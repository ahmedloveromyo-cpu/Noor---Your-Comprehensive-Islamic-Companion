
export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
}

export interface PrayerData {
  timings: PrayerTimings;
  hijri: {
    day: string;
    month: { ar: string; en: string };
    year: string;
    designation: { abbreviated: string };
  };
}

export const fetchPrayerTimes = async (location: { lat?: number; lng?: number; city?: string; country?: string }): Promise<PrayerData | null> => {
  try {
    let url = '';
    if (location.lat !== undefined && location.lng !== undefined) {
      url = `https://api.aladhan.com/v1/timings?latitude=${location.lat}&longitude=${location.lng}&method=5`; 
    } else {
      const address = `${location.city || 'Cairo'},${location.country || 'Egypt'}`;
      url = `https://api.aladhan.com/v1/timingsByAddress?address=${encodeURIComponent(address)}&method=5`;
    }

    const response = await fetch(url);
    const data = await response.json();
    if (data.code === 200) {
      return {
        timings: data.data.timings,
        hijri: data.data.date.hijri
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching prayer times:", error);
    return null;
  }
};

export const formatTo12h = (time24: string) => {
  if (!time24) return "";
  let [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'م' : 'ص';
  hours = hours % 12 || 12;
  const toAr = (n: string) => n.split('').map(d => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]).join('');
  const m = minutes < 10 ? `0${minutes}` : minutes.toString();
  return `${toAr(hours.toString())}:${toAr(m)} ${period}`;
};

export const getNextPrayer = (timings: PrayerTimings) => {
  const now = new Date();
  const prayerNames: (keyof PrayerTimings)[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const prayerLabels: Record<string, string> = {
    Fajr: 'الفجر',
    Dhuhr: 'الظهر',
    Asr: 'العصر',
    Maghrib: 'المغرب',
    Isha: 'العشاء'
  };

  const todayPrayers = prayerNames.map(name => {
    const [hours, minutes] = timings[name].split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return { name, label: prayerLabels[name], date };
  });

  let next = todayPrayers.find(p => p.date > now);

  if (!next) {
    const [hours, minutes] = timings['Fajr'].split(':').map(Number);
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(hours, minutes, 0, 0);
    next = { name: 'Fajr', label: 'الفجر', date };
  }

  return next;
};

export const formatCountdown = (targetDate: Date) => {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  if (diff <= 0) return "٠٠:٠٠:٠٠";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  const pad = (n: number) => n.toString().padStart(2, '0').split('').map(d => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]).join('');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

export const getIslamicMilestones = () => {
  const now = new Date();
  // Approximate dates for 1446-1447H / 2025
  const events = [
    { name: 'رمضان المبارك', date: new Date('2025-03-01T00:00:00'), type: 'ramadan' },
    { name: 'عيد الفطر المبارك', date: new Date('2025-03-31T00:00:00'), type: 'fitr' },
    { name: 'عيد الأضحى المبارك', date: new Date('2025-06-07T00:00:00'), type: 'adha' },
    { name: 'يوم عرفة', date: new Date('2025-06-06T00:00:00'), type: 'arafah' },
    { name: 'رأس السنة الهجرية', date: new Date('2025-06-26T00:00:00'), type: 'hijri_new' }
  ];

  const upcoming = events
    .filter(e => e.date > now)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  if (upcoming.length === 0) return null;

  const target = upcoming[0].date;
  const diffTime = target.getTime() - now.getTime();
  
  const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffTime % (1000 * 60)) / 1000);

  return {
    name: upcoming[0].name,
    days,
    hours,
    minutes,
    seconds,
    targetDate: target
  };
};

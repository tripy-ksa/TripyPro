
export function createItineraryPrompt({
  city, mood, budget, hours
}:{city:string;mood:string;budget:string;hours:number}) {
  return `أنشئ خطة يوم داخل مدينة ${city} لمدة ${hours} ساعات لمزاج "${mood}" وبميزانية ${budget}.
  أعدّ JSON بالمفاتيح: city, mood, budget, hours, items[].
  كل عنصر داخل items يحتوي: time, title, venue, notes.
  راعِ المسافات والزمن الواقعي (تقليل التنقّل قدر الإمكان) وتنوّع الأنشطة بين قهوة/طعام/تنزّه.`;
}

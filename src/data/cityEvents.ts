// احتياطي فقط: الشريط يقرأ من قاعدة البيانات (city_events + event_cities)، وهذه القائمة تُستخدم لو فشل الاتصال.
// فعاليات الشريط: قائمة يراجعها المالك. لا تُضاف فعالية بلا تاريخ ومصدر. المنتهية تختفي تلقائيًا.
// آخر مراجعة للمصادر: 2026-12-05
export type CityCode=string;
export type CityEvent={id:string;city:CityCode;ar:string;en:string;from:string;to:string;source:string};
export type CityNames=Record<string,{ar:string;en:string}>;
export const CITY:CityNames={RUH:{ar:'الرياض',en:'Riyadh'},DXB:{ar:'دبي',en:'Dubai'},CAI:{ar:'القاهرة',en:'Cairo'}};
export const EVENTS:CityEvent[]=[
 {id:'dsf',city:'DXB',ar:'مهرجان دبي للتسوق',en:'Dubai Shopping Festival',from:'2026-12-04',to:'2027-01-17',source:'https://www.visitdubai.com/en/festivals-and-events/dubai-shopping-festival'},
 {id:'cibf',city:'CAI',ar:'معرض القاهرة الدولي للكتاب',en:'Cairo International Book Fair',from:'2027-01-20',to:'2027-02-02',source:'https://cairoscene.com/News/Cairo-International-Book-Fair-Sets-January-2027-Dates'},
 {id:'wgs',city:'DXB',ar:'القمة العالمية للحكومات',en:'World Governments Summit',from:'2027-02-01',to:'2027-02-03',source:'https://www.worldgovernmentssummit.org/events/2027'},
 {id:'scup',city:'RUH',ar:'كأس السعودية للخيل',en:'The Saudi Cup',from:'2027-02-05',to:'2027-02-06',source:'https://www.arabnews.pk/sport/riyadh-racing-returns-to-king-abdulaziz-racecourse-3004322'},
 {id:'dwc',city:'DXB',ar:'كأس دبي العالمي',en:'Dubai World Cup',from:'2027-03-27',to:'2027-03-27',source:'https://www.gulftoday.ae/sport/2026/06/09/drc-announces-dates-for-carnival-and-31st-edition-of-dubai-world-cup'},
 {id:'egypes',city:'CAI',ar:'معرض مصر للطاقة EGYPES',en:'Egypt Energy Show',from:'2027-03-30',to:'2027-04-01',source:'https://www.egypes.com/exhibition/frequently-asked-questions/'},
];

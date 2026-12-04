import type {Lang} from "./brand-data";

export const prices={individual:3000,packageSessions:8,discountPercent:10,group:1500,club:1500} as const;
export const packageUnit=prices.individual*(1-prices.discountPercent/100);
export const packageTotal=packageUnit*prices.packageSessions;
export type PriceOption="individual"|"pack8"|"group"|"club";
export const money=(value:number,lang:Lang)=>new Intl.NumberFormat(lang==="es"?"es-CO":"ru-RU").format(value)+" ₽";
export function priceOptionLabel(option:PriceOption,lang:Lang){
 const es=lang==="es";
 switch(option){
  case "individual":return es?`Una clase individual de 60 min · ${money(prices.individual,lang)}`:`Индивидуальное занятие 60 мин · ${money(prices.individual,lang)}`;
  case "pack8":return es?`Paquete de 8 clases individuales de 60 min · ${money(packageTotal,lang)} (${money(packageUnit,lang)} por clase)`:`Пакет из 8 индивидуальных занятий по 60 мин · ${money(packageTotal,lang)} (${money(packageUnit,lang)} за занятие)`;
  case "group":return es?`Clase en grupo de 60 min · ${money(prices.group,lang)} por persona`:`Занятие в группе 60 мин · ${money(prices.group,lang)} с человека`;
  case "club":return es?`Club de conversación de 90 min · ${money(prices.club,lang)} por persona; apertura por confirmar`:`Разговорный клуб 90 мин · ${money(prices.club,lang)} с человека; дата начала пока не назначена`;
 }
}

export const learningMaterials=[
 {id:"petroleo",title:"Petróleo",kindEs:"LECTURA Y CONVERSACIÓN",kindRu:"ЧТЕНИЕ И ОБСУЖДЕНИЕ",descEs:"Un hallazgo inesperado para conversar, contar historias y practicar los pasados.",descRu:"Неожиданная находка: обсуждаем историю, пересказываем её и практикуем прошедшие времена.",pages:8,bytes:5133519,pdf:"materiales/ruisenol-petroleo.pdf",filename:"Ruisenol-Petroleo.pdf",samples:[{page:2,src:"materiales/petroleo-2.webp"},{page:4,src:"materiales/petroleo-4.webp"}]},
 {id:"una-buena-idea",title:"Una buena idea",kindEs:"LECTURA Y DEBATE",kindRu:"ЧТЕНИЕ И ДИСКУССИЯ",descEs:"Un relato de intriga para reconstruir lo ocurrido, defender tus ideas e imaginar otro final.",descRu:"История с интригой: восстанавливаем события, обсуждаем решения героев и придумываем другой финал.",pages:7,bytes:5399659,pdf:"materiales/ruisenol-una-buena-idea.pdf",filename:"Ruisenol-Una-buena-idea.pdf",samples:[{page:2,src:"materiales/una-buena-idea-2.webp"},{page:4,src:"materiales/una-buena-idea-4.webp"}]},
 {id:"contratiempo",title:"Contratiempo",kindEs:"CUADERNO DE CINE",kindRu:"ЗАНЯТИЯ ПО ФИЛЬМУ",descEs:"Un cuaderno para acompañar la película con vocabulario, pistas y preguntas que invitan a hablar.",descRu:"Тетрадь для работы с фильмом: слова, подсказки и вопросы для обсуждения во время просмотра.",pages:14,bytes:1691677,pdf:"materiales/ruisenol-contratiempo.pdf",filename:"Ruisenol-Contratiempo.pdf",samples:[{page:1,src:"materiales/contratiempo-1.webp"},{page:2,src:"materiales/contratiempo-2.webp"}]},
] as const;
export type LearningMaterial=typeof learningMaterials[number];

import type { CategoryId, QuickGroup, Unit } from '../types';

export interface StarterItem {
  name: string;
  category: CategoryId;
  unit?: Unit;
  staple?: boolean;
  groups?: QuickGroup[];
}

const S = true;
const D: QuickGroup[] = ['dorucak'];
const B: QuickGroup[] = ['beba'];

function c(category: CategoryId, items: [string, Unit?, boolean?, QuickGroup[]?][]): StarterItem[] {
  return items.map(([name, unit, staple, groups]) => ({ name, category, unit, staple, groups }));
}

export const STARTER_CATALOG: StarterItem[] = [
  ...c('povrce', [
    ['Krompir', 'kg'], ['Luk', 'kom'], ['Bijeli luk', 'glavica'], ['Mladi luk', 'vezica'], ['Mrkva', 'kom'],
    ['Paprika', 'kom'], ['Paradajz', 'kom'], ['Krastavac', 'kom'], ['Kupus', 'glavica'], ['Kiseli kupus', 'glavica'],
    ['Zelena salata', 'glavica'], ['Tikvice', 'kom'], ['Patlidžan', 'kom'], ['Špinat', 'g'], ['Blitva', 'vezica'],
    ['Peršun', 'vezica'], ['Korijen peršuna', 'kom'], ['Celer', 'kom'], ['Šampinjoni', 'g'], ['Mahune', 'g'],
    ['Batat', 'kg'], ['Bundeva', 'kg'], ['Brokula', 'kom'], ['Karfiol', 'kom'], ['Praziluk', 'kom'], ['Bamija', 'g'],
    ['Kelj', 'glavica'], ['Ljuta papričica', 'kom'], ['Cvekla', 'kom'], ['Šparoge', 'vezica'], ['Đumbir', 'kom'],
  ]),
  ...c('voce', [
    ['Jabuke', 'kom'], ['Banane', 'kom'], ['Narandže', 'kg'], ['Mandarine', 'kg'], ['Limun', 'kom'],
    ['Kruške', 'kom'], ['Grožđe', 'kg'], ['Jagode', 'g'], ['Višnje', 'g'],
  ]),
  ...c('pekara', [
    ['Hljeb', 'kom', false, D], ['Lepinje', 'kom'], ['Kifle', 'kom', false, D], ['Tost hljeb', 'paket', false, D],
    ['Jufke', 'paket'], ['Jufke za baklavu', 'paket'],
    ['Tortilje', 'paket'], ['Peciva za burger', 'paket'], ['Mlinci', 'paket'], ['Kadaif tijesto', 'paket'],
  ]),
  ...c('mlijecni', [
    ['Mlijeko', 'l', false, D], ['Jogurt', 'l', false, D], ['Kiselo mlijeko', 'l'], ['Kiselo vrhnje', 'kom'],
    ['Slatko vrhnje', 'ml'], ['Vrhnje za kuhanje', 'ml'], ['Sir', 'g', false, D], ['Feta sir', 'g'],
    ['Kačkavalj', 'g', false, D], ['Kajmak', 'g', false, D], ['Maslac', 'g'], ['Margarin', 'g'],
    ['Jaja', 'kom', false, D], ['Sirni namaz', 'kom', false, D],
    ['Maslo', 'g'], ['Mozzarella', 'g'], ['Parmezan', 'g'], ['Mascarpone', 'g'], ['Krem sir', 'g'],
  ]),
  ...c('delikatese', [
    ['Salama', 'g', false, D], ['Sudžuka', 'g', false, D], ['Pašteta', 'kom', false, D], ['Hrenovke', 'kom', false, D],
    ['Šunka', 'g', false, D], ['Pileća prsa (narezak)', 'g', false, D], ['Suho meso', 'g'], ['Goveđa pršuta', 'g'],
  ]),
  ...c('meso', [
    ['Mljeveno meso', 'g'], ['Pileći file', 'g'], ['Pileći batak i karabatak', 'kg'], ['Piletina za supu', 'g'],
    ['Junetina', 'g'], ['Teletina', 'g'], ['Govedina s kosti', 'g'], ['Ćevapi', 'kom'], ['Pljeskavice', 'kom'],
    ['Pastrmka', 'kom'],
    ['Janjetina', 'g'], ['Ćuretina', 'g'], ['Pileća krilca', 'kg'], ['Pileća jetrica', 'g'], ['Teleće nožice', 'kom'],
    ['Šaran', 'kg'], ['Orada', 'kom'], ['Losos', 'g'],
  ]),
  ...c('smrznuto', [
    ['Grašak (smrznuti)', 'g'], ['Špinat (smrznuti)', 'g'], ['Miješano povrće', 'g'], ['Pomfrit', 'g'],
    ['Riba (smrznuta)', 'g'], ['Sladoled', 'kom'],
    ['Oslić (smrznuti)', 'g'], ['Lignje', 'g'], ['Sipa', 'g'], ['Plodovi mora', 'g'], ['Lisnato tijesto', 'paket'],
  ]),
  ...c('suhe', [
    ['Riža', 'g'], ['Tjestenina', 'g'], ['Špageti', 'g'], ['Rezanci za supu', 'g'], ['Brašno', 'kg', S],
    ['Šećer', 'kg', S], ['Grah', 'g'], ['Sočivo', 'g'], ['Zobene pahuljice', 'g', false, B], ['Prezle', 'g'],
    ['Kvasac', 'paket'], ['Prašak za pecivo', 'paket'], ['Vanilin šećer', 'paket'], ['Orasi', 'g'], ['Griz', 'g'],
    ['Corn flakes', 'paket', false, D],
    ['Bulgur', 'g'], ['Crveno sočivo', 'g'], ['Slanutak', 'g'], ['Palenta', 'g'], ['Kukuruzno brašno', 'kg'],
    ['Tarhana', 'paket'], ['Kore za lazanje', 'paket'], ['Kaneloni', 'paket'], ['Njoki', 'g'], ['Azijski rezanci', 'g'],
    ['Mak', 'g'], ['Kokos', 'g'], ['Lješnjaci', 'g'], ['Pistacije', 'g'], ['Grožđice', 'g'], ['Susam', 'g'],
    ['Kakao', 'paket'], ['Puding', 'paket'], ['Šećer u prahu', 'paket'], ['Gustin', 'paket', S],
    ['Soda bikarbona', 'paket', S],
  ]),
  ...c('konzerve', [
    ['Pasirani paradajz', 'kom'], ['Paradajz pire', 'kom'], ['Tuna', 'konzerva'], ['Kukuruz šećerac', 'konzerva'],
    ['Ajvar', 'kom', false, D], ['Džem', 'kom', false, D], ['Med', 'kom', false, D], ['Kisele krastavice', 'kom'],
    ['Listovi vinove loze', 'paket'],
    ['Kokosovo mlijeko', 'konzerva'], ['Crveni grah (konzerva)', 'konzerva'], ['Ananas (konzerva)', 'konzerva'],
    ['Tahini', 'kom'], ['Pesto', 'kom'], ['Masline', 'g'],
  ]),
  ...c('zacini', [
    ['Ulje', 'l', S], ['Maslinovo ulje', 'l', S], ['So', 'kg', S], ['Biber', 'paket', S], ['Vegeta', 'paket', S],
    ['Aleva paprika', 'paket', S], ['Lovor', 'paket', S], ['Sirće', 'l', S], ['Origano', 'paket', S],
    ['Cimet', 'paket', S],
    ['Kumin', 'paket', S], ['Kurkuma', 'paket', S], ['Curry', 'paket', S], ['Garam masala', 'paket', S],
    ['Ljuta paprika (mljevena)', 'paket', S], ['Bosiljak', 'paket', S], ['Ruzmarin', 'paket', S],
    ['Muškatni oraščić', 'paket', S], ['Karanfilić', 'paket', S], ['Suha nana', 'paket', S], ['Soja sos', 'kom'], ['Kečap', 'kom'], ['Majoneza', 'kom'], ['Senf', 'kom'],
  ]),
  ...c('slatko', [
    ['Čokolada', 'kom'], ['Keks', 'paket'], ['Eurokrem', 'kom', false, D], ['Čips', 'kom'], ['Napolitanke', 'paket'], ['Čokolada za kuhanje', 'g'], ['Piškote', 'paket'],
  ]),
  ...c('pice', [
    ['Voda', 'l'], ['Mineralna voda', 'l'], ['Sok', 'l'], ['Kafa', 'paket', false, D], ['Čaj', 'paket'], ['Sok od grožđa', 'l'],
  ]),
  ...c('beba', [
    ['Pelene', 'paket', false, B], ['Vlažne maramice', 'paket', false, B], ['Adaptirano mlijeko', 'kom', false, B],
    ['Dječija kašica', 'kom', false, B], ['Dječiji keks', 'paket', false, B], ['Krema za bebe', 'kom', false, B],
  ]),
  ...c('higijena', [
    ['Sapun', 'kom'], ['Toalet papir', 'paket'], ['Šampon', 'kom'], ['Pasta za zube', 'kom'],
    ['Četkica za zube', 'kom'], ['Papirni ubrusi', 'paket'], ['Papirne maramice', 'paket'], ['Dezodorans', 'kom'],
    ['Gel za tuširanje', 'kom'],
  ]),
  ...c('kucna', [
    ['Deterdžent za suđe', 'kom'], ['Deterdžent za veš', 'kom'], ['Omekšivač', 'kom'], ['Tablete za mašinu za suđe', 'paket'],
    ['Kese za smeće', 'paket'], ['Spužve', 'paket'], ['Sredstvo za čišćenje', 'kom'], ['Alu folija', 'kom'],
    ['Papir za pečenje', 'kom'], ['Prozirna folija', 'kom'],
  ]),
];

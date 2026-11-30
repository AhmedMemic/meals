import type { Meal } from '../types';
import { i, m, z } from './mealHelpers';

// Meals from the family's list (Nov 2026): everything we eat or might try one day.
// All halal: no pork or alcohol (goveđa pršuta, sudžuka, sok od grožđa instead).
// Amounts are for the whole pot / tray, not per person. Baby meals: no salt or sugar.

const soak = 'Potopiti u vodu noć prije.';

export const MORE_MEALS: Meal[] = [
  // ---- Čorbe i supe ----
  m('tarhana', 'Tarhana čorba', 'corba', [
    i('Tarhana', 1, 'paket'), i('Pileći file', 300, 'g'), i('Mrkva', 1, 'kom'), i('Luk', 1, 'kom'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ], { days: 2 }),
  m('corba-bamija', 'Čorba od bamije', 'corba', [
    i('Bamija', 300, 'g'), i('Pileći file', 400, 'g'), i('Mrkva', 1, 'kom'), i('Luk', 1, 'kom'), i('Limun', 1, 'kom'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'S piletinom ili teletinom.' }),
  m('krompir-corba', 'Krompir čorba', 'corba', [
    i('Krompir', 1, 'kg'), i('Mrkva', 1, 'kom'), i('Luk', 1, 'kom'), i('Kiselo vrhnje', 1, 'kom'), i('Peršun', 1, 'vezica'),
    ...z('Brašno', 'Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('corba-sampinjoni', 'Čorba od šampinjona', 'corba', [
    i('Šampinjoni', 500, 'g'), i('Krompir', 0.3, 'kg'), i('Luk', 1, 'kom'), i('Vrhnje za kuhanje', 200, 'ml'),
    i('Peršun', 1, 'vezica'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('grah-corba', 'Grah čorba', 'corba', [
    i('Grah', 300, 'g'), i('Suho meso', 200, 'g'), i('Luk', 1, 'kom'), i('Mrkva', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    ...z('Aleva paprika', 'Lovor', 'Brašno', 'Ulje', 'So'),
  ], { days: 2, notes: `Rijetki grah, više vode. Grah: ${soak.toLowerCase()}` }),
  m('cufte-corba', 'Ćufte čorba', 'corba', [
    i('Mljeveno meso', 400, 'g'), i('Riža', 50, 'g'), i('Jaja', 1, 'kom'), i('Krompir', 0.4, 'kg'), i('Mrkva', 2, 'kom'),
    i('Luk', 1, 'kom'), i('Peršun', 1, 'vezica'), ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ], { days: 2, notes: 'Male ćuftice kuhane u čorbi s povrćem.' }),
  m('jagnjeca-corba', 'Jagnjeća čorba', 'corba', [
    i('Janjetina', 500, 'g'), i('Mrkva', 2, 'kom'), i('Krompir', 0.4, 'kg'), i('Luk', 1, 'kom'), i('Kiselo vrhnje', 1, 'kom'),
    i('Jaja', 1, 'kom'), i('Peršun', 1, 'vezica'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('fis-paprikas', 'Fiš paprikaš', 'corba', [
    i('Šaran', 1.5, 'kg'), i('Luk', 3, 'kom'), i('Paradajz pire', 1, 'kom'), i('Ljuta papričica', 2, 'kom'),
    i('Tjestenina', 300, 'g'), ...z('Aleva paprika', 'So'),
  ], { days: 2, notes: 'Riblji paprikaš (šaran ili som), uz široke rezance.' }),
  m('manestra', 'Maneštra', 'corba', [
    i('Grah', 300, 'g'), i('Suho meso', 300, 'g'), i('Krompir', 0.4, 'kg'), i('Mrkva', 2, 'kom'), i('Luk', 1, 'kom'),
    i('Kukuruz šećerac', 1, 'konzerva'), i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'Lovor', 'So', 'Biber'),
  ], { days: 2, notes: `Istarska, s grahom, povrćem i goveđim suhim mesom. Grah: ${soak.toLowerCase()}` }),
  m('riblja-corba', 'Riblja čorba', 'corba', [
    i('Šaran', 1.5, 'kg'), i('Luk', 3, 'kom'), i('Mrkva', 2, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'So', 'Biber'),
  ], { days: 2, notes: 'Šaran ili som.' }),
  m('mercimek', 'Mercimek čorba', 'corba', [
    i('Crveno sočivo', 300, 'g'), i('Luk', 1, 'kom'), i('Mrkva', 1, 'kom'), i('Krompir', 0.2, 'kg'), i('Limun', 1, 'kom'),
    i('Maslac', 30, 'g'), ...z('Kumin', 'Aleva paprika', 'Ulje', 'So'),
  ], { days: 2, notes: 'Turska čorba od crvenog sočiva, na kraju propasirati.' }),
  m('ezogelin', 'Ezogelin čorba', 'corba', [
    i('Crveno sočivo', 250, 'g'), i('Bulgur', 50, 'g'), i('Riža', 30, 'g'), i('Luk', 1, 'kom'), i('Paradajz pire', 1, 'kom'),
    i('Maslac', 30, 'g'), ...z('Suha nana', 'Ljuta paprika (mljevena)', 'Ulje', 'So'),
  ], { days: 2, notes: 'Sočivo, bulgur i ljuta paprika.' }),

  // ---- Kuhana jela i variva ----
  m('sitni-cevap', 'Sitni ćevap', 'kuhano', [
    i('Teletina', 700, 'g'), i('Luk', 4, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Paradajz pire', 1, 'kom'),
    i('Peršun', 1, 'vezica'), ...z('Aleva paprika', 'Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Teletina na kockice s puno luka, krčka se u čorbi.' }),
  m('kapama', 'Kapama', 'kuhano', [
    i('Janjetina', 800, 'g'), i('Špinat', 600, 'g'), i('Mladi luk', 2, 'vezica'), i('Jogurt', 0.5, 'l'), i('Jaja', 2, 'kom'),
    ...z('Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Janjetina sa zeljem (ili špinatom) i mladim lukom, prelivena jogurtom s jajima.' }),
  m('bamija', 'Bamija s mesom', 'kuhano', [
    i('Bamija', 500, 'g'), i('Junetina', 500, 'g'), i('Luk', 2, 'kom'), i('Paradajz', 2, 'kom'), i('Limun', 1, 'kom'),
    ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('kelj', 'Kelj s mesom', 'kuhano', [
    i('Kelj', 1, 'glavica'), i('Junetina', 400, 'g'), i('Krompir', 0.5, 'kg'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    ...z('Aleva paprika', 'Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('slatki-kupus', 'Slatki kupus s mesom', 'kuhano', [
    i('Kupus', 1, 'glavica'), i('Junetina', 500, 'g'), i('Luk', 1, 'kom'), i('Paradajz pire', 1, 'kom'), i('Riža', 50, 'g'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('tikvice-meso', 'Tikvice s mesom', 'kuhano', [
    i('Tikvice', 4, 'kom'), i('Junetina', 400, 'g'), i('Krompir', 0.4, 'kg'), i('Luk', 1, 'kom'), i('Paradajz', 2, 'kom'),
    i('Peršun', 1, 'vezica'), ...z('Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('patlidzan-meso', 'Patlidžan s mesom', 'kuhano', [
    i('Patlidžan', 3, 'kom'), i('Junetina', 400, 'g'), i('Luk', 1, 'kom'), i('Paradajz', 3, 'kom'), i('Paprika', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), ...z('Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('pileci-paprikas', 'Pileći paprikaš', 'kuhano', [
    i('Pileći batak i karabatak', 1, 'kg'), i('Luk', 3, 'kom'), i('Paprika', 2, 'kom'), i('Paradajz pire', 1, 'kom'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Aleva paprika', 'Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('teleci-paprikas', 'Teleći paprikaš', 'kuhano', [
    i('Teletina', 700, 'g'), i('Luk', 3, 'kom'), i('Paprika', 2, 'kom'), i('Krompir', 0.5, 'kg'), i('Paradajz pire', 1, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('jetrica', 'Pileća jetrica s lukom', 'kuhano', [
    i('Pileća jetrica', 500, 'g'), i('Luk', 3, 'kom'), ...z('Brašno', 'Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Uz pire ili rižu.' }),
  m('teleci-pilav', 'Teleći pilav', 'kuhano', [
    i('Teletina', 500, 'g'), i('Riža', 300, 'g'), i('Luk', 1, 'kom'), i('Mrkva', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ]),
  m('tirit', 'Tirit', 'kuhano', [
    i('Piletina za supu', 600, 'g'), i('Hljeb', 1, 'kom'), i('Mrkva', 1, 'kom'), i('Luk', 1, 'kom'), i('Maslo', 50, 'g'),
    ...z('So', 'Biber'),
  ], { notes: 'Hljeb ili jufka preliveni pilećom čorbom, s piletinom odozgo.' }),
  m('kalja', 'Kalja', 'kuhano', [
    i('Kupus', 1, 'glavica'), i('Janjetina', 700, 'g'), i('Luk', 2, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Kupus s ovčetinom ili janjetinom.' }),
  m('paca', 'Pača', 'kuhano', [
    i('Teleće nožice', 4, 'kom'), i('Bijeli luk', 2, 'glavica'), i('Jaja', 2, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Teleće nožice u aspiku: kuha se dugo, jede se hladno.' }),
  m('bungur-pilav', 'Bungur pilav', 'kuhano', [
    i('Bulgur', 300, 'g'), i('Junetina', 400, 'g'), i('Luk', 1, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Bulgur (bungur) s mesom.' }),
  m('hadzijski-cevap', 'Hadžijski ćevap', 'kuhano', [
    i('Teletina', 700, 'g'), i('Luk', 4, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Paradajz', 2, 'kom'), i('Paprika', 2, 'kom'),
    ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Teletina s lukom u lonču, krčka se polako.' }),
  m('pasticada', 'Pašticada', 'kuhano', [
    i('Junetina', 1200, 'g'), i('Luk', 2, 'kom'), i('Mrkva', 2, 'kom'), i('Korijen peršuna', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), i('Sok od grožđa', 0.3, 'l'), i('Paradajz pire', 1, 'kom'), i('Njoki', 500, 'g'),
    ...z('Sirće', 'Ulje', 'So', 'Biber', 'Lovor', 'Karanfilić', 'Muškatni oraščić'),
  ], { days: 2, notes: 'Umjesto vina sok od grožđa ili malo sirćeta. Meso marinirati noć prije. Uz njoke.' }),
  m('cobanac', 'Čobanac', 'kuhano', [
    i('Junetina', 1000, 'g'), i('Luk', 4, 'kom'), i('Paprika', 3, 'kom'), i('Paradajz pire', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), i('Ljuta papričica', 1, 'kom'), ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Slavonski, od junetine.' }),
  m('brudet', 'Brudet', 'kuhano', [
    i('Riba (smrznuta)', 1000, 'g'), i('Luk', 2, 'kom'), i('Pasirani paradajz', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    i('Peršun', 1, 'vezica'), i('Palenta', 300, 'g'), ...z('Sirće', 'Maslinovo ulje', 'So', 'Biber'),
  ], { notes: 'Riblji, uz palentu.' }),
  m('gregada', 'Gregada', 'kuhano', [
    i('Riba (smrznuta)', 1000, 'g'), i('Krompir', 1, 'kg'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    i('Peršun', 1, 'vezica'), ...z('Maslinovo ulje', 'So', 'Biber'),
  ], { notes: 'Riba s krompirom.' }),
  m('fuzi-gulas', 'Fuži s gulašem', 'kuhano', [
    i('Junetina', 700, 'g'), i('Tjestenina', 500, 'g'), i('Luk', 3, 'kom'), i('Mrkva', 1, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Gulaš od junetine, uz fuže.' }),
  m('sataras', 'Sataraš', 'kuhano', [
    i('Paprika', 5, 'kom'), i('Paradajz', 4, 'kom'), i('Luk', 2, 'kom'), i('Jaja', 4, 'kom'), ...z('Ulje', 'So', 'Biber'),
  ]),
  m('muckalica', 'Mućkalica', 'kuhano', [
    i('Junetina', 600, 'g'), i('Paprika', 4, 'kom'), i('Luk', 3, 'kom'), i('Paradajz', 3, 'kom'), i('Ljuta papričica', 1, 'kom'),
    ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Junetina ili piletina, s paprikom i lukom.' }),
  m('svadbarski-kupus', 'Svadbarski kupus', 'kuhano', [
    i('Kiseli kupus', 1, 'glavica'), i('Junetina', 800, 'g'), i('Suho meso', 300, 'g'), i('Luk', 2, 'kom'),
    i('Bijeli luk', 1, 'glavica'), ...z('Aleva paprika', 'Lovor', 'Ulje', 'Biber'),
  ], { days: 3, notes: 'S junetinom. Kuha se dugo, najbolji podgrijan.' }),
  m('vojvodjanski-paprikas', 'Vojvođanski paprikaš', 'kuhano', [
    i('Pileći batak i karabatak', 1.2, 'kg'), i('Luk', 3, 'kom'), i('Paprika', 3, 'kom'), i('Paradajz', 2, 'kom'),
    i('Krompir', 0.5, 'kg'), i('Ljuta papričica', 1, 'kom'), ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Pileći.' }),
  m('dinstana-junetina', 'Dinstana junetina s mrkvom', 'kuhano', [
    i('Junetina', 700, 'g'), i('Mrkva', 5, 'kom'), i('Luk', 2, 'kom'), i('Krompir', 0.6, 'kg'),
    ...z('Brašno', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('kuru-fasulye', 'Kuru fasulye', 'kuhano', [
    i('Grah', 500, 'g'), i('Junetina', 400, 'g'), i('Luk', 2, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Ljuta paprika (mljevena)', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: `Turski grah s junetinom, uz pilav. Grah: ${soak.toLowerCase()}` }),
  m('etli-nohut', 'Etli nohut', 'kuhano', [
    i('Slanutak', 400, 'g'), i('Junetina', 400, 'g'), i('Luk', 1, 'kom'), i('Paradajz pire', 1, 'kom'),
    ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: `Slanutak s mesom. Slanutak: ${soak.toLowerCase()}` }),
  m('turske-mantije', 'Turske mantije', 'kuhano', [
    i('Brašno', 0.4, 'kg'), i('Mljeveno meso', 300, 'g'), i('Luk', 1, 'kom'), i('Jaja', 1, 'kom'), i('Jogurt', 0.5, 'l'),
    i('Bijeli luk', 1, 'glavica'), i('Maslac', 50, 'g'), ...z('Ljuta paprika (mljevena)', 'Suha nana', 'So'),
  ], { notes: 'Sitni kuhani džepići s mesom, s jogurtom, bijelim lukom i maslacem s paprikom.' }),
  m('tavuk-sote', 'Tavuk sote', 'kuhano', [
    i('Pileći file', 600, 'g'), i('Paprika', 2, 'kom'), i('Paradajz', 3, 'kom'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    ...z('Ljuta paprika (mljevena)', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Piletina s paprikom i paradajzom.' }),
  m('tas-kebab', 'Tas kebab', 'kuhano', [
    i('Junetina', 700, 'g'), i('Luk', 2, 'kom'), i('Paradajz pire', 1, 'kom'), i('Paprika', 1, 'kom'), i('Krompir', 0.4, 'kg'),
    ...z('Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Junetina u sosu.' }),
  m('hunkar-begendi', 'Hünkar beğendi', 'kuhano', [
    i('Junetina', 600, 'g'), i('Patlidžan', 4, 'kom'), i('Mlijeko', 0.4, 'l'), i('Kačkavalj', 100, 'g'), i('Maslac', 50, 'g'),
    i('Luk', 1, 'kom'), i('Paradajz', 2, 'kom'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Junetina u sosu na pireu od pečenog patlidžana.' }),
  m('stroganoff', 'Stroganoff', 'kuhano', [
    i('Junetina', 600, 'g'), i('Šampinjoni', 400, 'g'), i('Luk', 1, 'kom'), i('Kiselo vrhnje', 2, 'kom'),
    i('Senf', 1, 'kašika'), i('Riža', 250, 'g'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Junetina u sosu od vrhnja i gljiva, uz rižu.' }),

  // ---- Dolme i sarme ----
  m('punjene-tikvice', 'Punjene tikvice', 'kuhano', [
    i('Tikvice', 4, 'kom'), i('Mljeveno meso', 500, 'g'), i('Riža', 100, 'g'), i('Luk', 1, 'kom'),
    i('Pasirani paradajz', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { days: 2 }),
  m('punjeni-patlidzani', 'Punjeni patlidžani', 'kuhano', [
    i('Patlidžan', 4, 'kom'), i('Mljeveno meso', 500, 'g'), i('Riža', 100, 'g'), i('Luk', 1, 'kom'),
    i('Pasirani paradajz', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { days: 2 }),
  m('punjeni-paradajz', 'Punjeni paradajz', 'kuhano', [
    i('Paradajz', 8, 'kom'), i('Mljeveno meso', 400, 'g'), i('Riža', 100, 'g'), i('Luk', 1, 'kom'), i('Peršun', 1, 'vezica'),
    ...z('Ulje', 'So', 'Biber'),
  ]),
  m('punjeni-krompir', 'Punjeni krompir', 'kuhano', [
    i('Krompir', 1.2, 'kg'), i('Mljeveno meso', 400, 'g'), i('Luk', 1, 'kom'), i('Kiselo vrhnje', 1, 'kom'),
    ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { notes: 'Krupni krompiri, izdubljeni i punjeni mesom.' }),
  m('bosanske-dolme', 'Bosanske dolme', 'kuhano', [
    i('Paprika', 4, 'kom'), i('Luk', 5, 'kom'), i('Tikvice', 2, 'kom'), i('Paradajz', 4, 'kom'), i('Mljeveno meso', 800, 'g'),
    i('Riža', 150, 'g'), i('Kiselo vrhnje', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { days: 3, notes: 'Miješane dolme: paprika, luk, tikvica, paradajz.' }),
  m('sarma-zelje', 'Sarma od zelja ili blitve', 'kuhano', [
    i('Blitva', 2, 'vezica'), i('Mljeveno meso', 500, 'g'), i('Riža', 100, 'g'), i('Luk', 1, 'kom'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { days: 2 }),

  // ---- Pite ----
  m('pita-praziluk', 'Pita od praziluka', 'pita', [
    i('Jufke', 1, 'paket'), i('Praziluk', 4, 'kom'), i('Sir', 300, 'g'), i('Jaja', 2, 'kom'), i('Kiselo vrhnje', 1, 'kom'),
    ...z('Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('pita-piletina', 'Pita s piletinom', 'pita', [
    i('Jufke', 1, 'paket'), i('Pileći file', 600, 'g'), i('Luk', 1, 'kom'), i('Šampinjoni', 200, 'g'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ], { days: 2 }),
  m('pita-meso-krompir', 'Pita s mesom i krompirom', 'pita', [
    i('Jufke', 1, 'paket'), i('Mljeveno meso', 400, 'g'), i('Krompir', 0.6, 'kg'), i('Luk', 2, 'kom'), ...z('Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('maslenica', 'Maslenica', 'pita', [
    i('Jufke', 1, 'paket'), i('Maslo', 200, 'g'), i('Kajmak', 200, 'g'), i('Jaja', 2, 'kom'), ...z('So'),
  ], { notes: 'Pita s maslom i kajmakom.' }),
  m('lijena-pita', 'Lijena pita', 'pita', [
    i('Jufke', 1, 'paket'), i('Sir', 400, 'g'), i('Jaja', 3, 'kom'), i('Jogurt', 0.5, 'l'), i('Kiselo vrhnje', 1, 'kom'),
    ...z('Ulje', 'So'),
  ], { days: 2, notes: 'Brza pita iz tepsije: jufke se samo slažu, bez savijanja.' }),
  m('burek-tava', 'Burek u tavi', 'pita', [
    i('Jufke', 1, 'paket'), i('Mljeveno meso', 400, 'g'), i('Luk', 1, 'kom'), ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Brzi burek od gotovih jufki, peče se u tavi.' }),
  m('mantije', 'Mantije', 'pita', [
    i('Brašno', 0.5, 'kg'), i('Mljeveno meso', 500, 'g'), i('Luk', 1, 'kom'), i('Kiselo vrhnje', 2, 'kom'),
    i('Jogurt', 0.5, 'l'), ...z('Ulje', 'So', 'Biber'),
  ], { days: 2, notes: 'Male pitice s mesom, prelivene vrhnjem.' }),
  m('pitulice', 'Pitulice', 'pita', [
    i('Brašno', 0.5, 'kg'), i('Kiselo mlijeko', 0.5, 'l'), i('Kvasac', 1, 'paket'), i('Kajmak', 200, 'g'), ...z('Ulje', 'So'),
  ], { notes: 'Prhke pitice bez nadjeva, uz kajmak ili jogurt.' }),
  m('ljevaca', 'Ljevača', 'pita', [
    i('Kukuruzno brašno', 0.3, 'kg'), i('Jaja', 3, 'kom'), i('Jogurt', 0.5, 'l'), i('Sir', 300, 'g'),
    i('Kiselo vrhnje', 1, 'kom'), ...z('Ulje', 'So'),
  ], { notes: 'Razljevuša: kukuruzna pita s jogurtom.' }),
  m('strukli', 'Zagorski štrukli', 'pita', [
    i('Brašno', 0.5, 'kg'), i('Sir', 600, 'g'), i('Jaja', 3, 'kom'), i('Kiselo vrhnje', 2, 'kom'), i('Maslac', 50, 'g'),
    ...z('Ulje', 'So'),
  ], { notes: 'Sirni, kuhani ili pečeni.' }),
  m('gibanica', 'Gibanica', 'pita', [
    i('Jufke', 1, 'paket'), i('Sir', 500, 'g'), i('Jaja', 5, 'kom'), i('Kiselo vrhnje', 1, 'kom'),
    i('Mineralna voda', 0.2, 'l'), ...z('Ulje', 'So'),
  ], { days: 2 }),
  m('su-boregi', 'Su böreği', 'pita', [
    i('Jufke', 1, 'paket'), i('Sir', 500, 'g'), i('Jaja', 3, 'kom'), i('Maslac', 150, 'g'), i('Mlijeko', 0.2, 'l'),
    i('Peršun', 1, 'vezica'), ...z('So'),
  ], { days: 2, notes: 'Pita od kuhanih jufki sa sirom.' }),
  m('sigara-boregi', 'Sigara böreği', 'pita', [
    i('Jufke', 1, 'paket'), i('Sir', 400, 'g'), i('Jaja', 1, 'kom'), i('Peršun', 1, 'vezica'), ...z('Ulje'),
  ], { notes: 'Pržene rolice sa sirom.' }),
  m('gozleme', 'Gözleme', 'pita', [
    i('Brašno', 0.5, 'kg'), i('Jogurt', 0.3, 'l'), i('Sir', 300, 'g'), i('Špinat', 300, 'g'), ...z('Ulje', 'So'),
  ], { notes: 'Sa sirom, špinatom ili mesom.' }),

  // ---- Roštilj i pečeno ----
  m('tava', 'Tava', 'peceno', [
    i('Junetina', 600, 'g'), i('Krompir', 0.8, 'kg'), i('Paprika', 2, 'kom'), i('Paradajz', 2, 'kom'), i('Luk', 2, 'kom'),
    i('Tikvice', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika', 'Vegeta'),
  ], { days: 2, notes: 'Meso i povrće iz rerne.' }),
  m('janjetina-sac', 'Janjetina ispod sača', 'peceno', [
    i('Janjetina', 1500, 'g'), i('Krompir', 1.5, 'kg'), i('Luk', 2, 'kom'), ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Bez sača: u zatvorenoj posudi u rerni.' }),
  m('teletina-sac', 'Teletina ispod sača', 'peceno', [
    i('Teletina', 1200, 'g'), i('Krompir', 1.5, 'kg'), i('Mrkva', 2, 'kom'), i('Luk', 2, 'kom'),
    ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ], { notes: 'S krompirom. Bez sača: u zatvorenoj posudi u rerni.' }),
  m('pileci-raznjici', 'Pileći ražnjići', 'peceno', [
    i('Pileći file', 800, 'g'), i('Paprika', 2, 'kom'), i('Luk', 2, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ]),
  m('sudzukice', 'Sudžukice na žaru', 'peceno', [
    i('Sudžuka', 600, 'g'), i('Lepinje', 2, 'kom'), i('Luk', 1, 'kom'), i('Kajmak', 200, 'g'),
  ]),
  m('punjena-pljeskavica', 'Punjena pljeskavica', 'peceno', [
    i('Mljeveno meso', 800, 'g'), i('Kajmak', 200, 'g'), i('Kačkavalj', 100, 'g'), i('Luk', 1, 'kom'), i('Lepinje', 2, 'kom'),
    ...z('So', 'Biber'),
  ], { notes: 'Punjena kajmakom ili sirom.' }),
  m('bataci-rerna', 'Pečeni pileći bataci u rerni', 'peceno', [
    i('Pileći batak i karabatak', 1.2, 'kg'), i('Krompir', 1, 'kg'), i('Bijeli luk', 1, 'glavica'),
    ...z('Ulje', 'So', 'Biber', 'Aleva paprika', 'Ruzmarin'),
  ]),
  m('krilca', 'Pileća krilca iz rerne', 'peceno', [
    i('Pileća krilca', 1, 'kg'), i('Med', 2, 'kašika'), i('Kečap', 3, 'kašika'), i('Bijeli luk', 1, 'glavica'),
    ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ]),
  m('telece-snicle', 'Teleće šnicle u sosu', 'peceno', [
    i('Teletina', 600, 'g'), i('Šampinjoni', 250, 'g'), i('Vrhnje za kuhanje', 200, 'ml'), i('Luk', 1, 'kom'),
    ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ]),
  m('pohovane-tikvice', 'Pohovane tikvice ili patlidžan', 'peceno', [
    i('Tikvice', 3, 'kom'), i('Jaja', 2, 'kom'), i('Prezle', 150, 'g'), i('Jogurt', 0.5, 'l'), ...z('Brašno', 'Ulje', 'So'),
  ], { notes: 'Može i patlidžan umjesto tikvica. Uz jogurt.' }),
  m('kljukusa', 'Kljukuša', 'peceno', [
    i('Krompir', 1.5, 'kg'), i('Jogurt', 1, 'l'), i('Jaja', 2, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Brašno', 'Ulje', 'So'),
  ], { notes: 'Krajiško jelo: naribani krompir pečen u tepsiji, preliven jogurtom s bijelim lukom.' }),
  m('purica-mlinci', 'Purica s mlincima', 'peceno', [
    i('Ćuretina', 1500, 'g'), i('Mlinci', 1, 'paket'), i('Maslac', 50, 'g'), ...z('Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('riba-gradele', 'Riba na gradele s blitvom i krompirom', 'peceno', [
    i('Orada', 2, 'kom'), i('Blitva', 2, 'vezica'), i('Krompir', 0.8, 'kg'), i('Bijeli luk', 1, 'glavica'), i('Limun', 1, 'kom'),
    ...z('Maslinovo ulje', 'So'),
  ]),
  m('kotlovina', 'Kotlovina', 'peceno', [
    i('Pileći file', 500, 'g'), i('Junetina', 500, 'g'), i('Luk', 2, 'kom'), i('Paprika', 3, 'kom'), i('Paradajz', 2, 'kom'),
    ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Piletina i junetina pečene u velikoj tavi s povrćem.' }),
  m('punjene-lignje', 'Punjene lignje', 'peceno', [
    i('Lignje', 1000, 'g'), i('Riža', 100, 'g'), i('Bijeli luk', 1, 'glavica'), i('Peršun', 1, 'vezica'), i('Prezle', 50, 'g'),
    i('Krompir', 0.8, 'kg'), ...z('Maslinovo ulje', 'So', 'Biber'),
  ], { notes: 'Nadjev od riže, krakova lignje, bijelog luka i peršuna.' }),
  m('karadjordjeva', 'Karađorđeva šnicla', 'peceno', [
    i('Pileći file', 600, 'g'), i('Kajmak', 200, 'g'), i('Jaja', 2, 'kom'), i('Prezle', 150, 'g'), i('Pomfrit', 750, 'g'),
    ...z('Brašno', 'Ulje', 'So'),
  ], { notes: 'Teleća ili pileća, punjena kajmakom, bez šunke.' }),
  m('gurmanska', 'Gurmanska pljeskavica', 'peceno', [
    i('Mljeveno meso', 800, 'g'), i('Kajmak', 150, 'g'), i('Sudžuka', 100, 'g'), i('Kačkavalj', 100, 'g'), i('Luk', 1, 'kom'),
    i('Lepinje', 2, 'kom'), ...z('Ljuta paprika (mljevena)', 'So', 'Biber'),
  ], { notes: 'S kajmakom i sudžukom umjesto slanine.' }),
  m('podvarak', 'Podvarak', 'peceno', [
    i('Kiseli kupus', 1, 'glavica'), i('Pileći batak i karabatak', 1, 'kg'), i('Luk', 1, 'kom'),
    ...z('Aleva paprika', 'Lovor', 'Ulje', 'Biber'),
  ], { days: 2, notes: 'Kiseli kupus zapečen s piletinom ili ćuretinom.' }),
  m('prebranac', 'Prebranac', 'peceno', [
    i('Grah', 500, 'g'), i('Luk', 4, 'kom'), ...z('Aleva paprika', 'Lovor', 'Ulje', 'So', 'Biber'),
  ], { days: 2, notes: `Pečeni grah. Grah: ${soak.toLowerCase()}` }),
  m('culbastija', 'Ćulbastija', 'peceno', [
    i('Pileći file', 800, 'g'), i('Luk', 1, 'kom'), i('Lepinje', 2, 'kom'), i('Kajmak', 150, 'g'), ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Pileća ili teleća, s roštilja.' }),
  m('rolovana-prsa', 'Rolovana pileća prsa s kajmakom', 'peceno', [
    i('Pileći file', 700, 'g'), i('Kajmak', 200, 'g'), i('Kačkavalj', 100, 'g'), ...z('Ulje', 'So', 'Biber'),
  ]),
  m('karniyarik', 'Karniyarik', 'peceno', [
    i('Patlidžan', 4, 'kom'), i('Mljeveno meso', 400, 'g'), i('Luk', 1, 'kom'), i('Paprika', 2, 'kom'), i('Paradajz', 3, 'kom'),
    i('Bijeli luk', 1, 'glavica'), ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Patlidžan punjen mljevenim mesom.' }),
  m('imam-bayildi', 'Imam bayildi', 'peceno', [
    i('Patlidžan', 4, 'kom'), i('Luk', 3, 'kom'), i('Paradajz', 4, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Peršun', 1, 'vezica'),
    ...z('Maslinovo ulje', 'Šećer', 'So'),
  ], { notes: 'Patlidžan s lukom i paradajzom, posno.' }),
  m('musaka-patlidzan', 'Musaka od patlidžana', 'peceno', [
    i('Patlidžan', 4, 'kom'), i('Mljeveno meso', 500, 'g'), i('Luk', 1, 'kom'), i('Pasirani paradajz', 1, 'kom'),
    i('Jaja', 2, 'kom'), i('Mlijeko', 0.3, 'l'), ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ], { days: 2 }),
  m('kofte', 'Köfte', 'peceno', [
    i('Mljeveno meso', 700, 'g'), i('Luk', 1, 'kom'), i('Prezle', 50, 'g'), i('Peršun', 1, 'vezica'), i('Lepinje', 2, 'kom'),
    ...z('Kumin', 'So', 'Biber'),
  ], { notes: 'Turske ćufte s roštilja.' }),
  m('adana', 'Adana kebab', 'peceno', [
    i('Mljeveno meso', 700, 'g'), i('Paprika', 1, 'kom'), i('Ljuta papričica', 1, 'kom'), i('Luk', 1, 'kom'), i('Lepinje', 2, 'kom'),
    ...z('Ljuta paprika (mljevena)', 'Kumin', 'So'),
  ]),
  m('iskender', 'Iskender kebab', 'peceno', [
    i('Junetina', 600, 'g'), i('Lepinje', 2, 'kom'), i('Jogurt', 0.5, 'l'), i('Pasirani paradajz', 1, 'kom'),
    i('Maslac', 50, 'g'), ...z('So', 'Biber'),
  ], { notes: 'Tanko meso na pideu, paradajz sos, jogurt i vrući maslac.' }),
  m('tavuk-sis', 'Tavuk şiş', 'peceno', [
    i('Pileći file', 800, 'g'), i('Jogurt', 0.2, 'l'), i('Paradajz pire', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    i('Limun', 1, 'kom'), ...z('Aleva paprika', 'Kumin', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Pileći ražnjići u marinadi od jogurta.' }),
  m('quiche', 'Quiche', 'peceno', [
    i('Lisnato tijesto', 1, 'paket'), i('Pileći file', 300, 'g'), i('Jaja', 4, 'kom'), i('Vrhnje za kuhanje', 200, 'ml'),
    i('Kačkavalj', 150, 'g'), i('Brokula', 1, 'kom'), ...z('So', 'Biber', 'Muškatni oraščić'),
  ], { notes: 'S piletinom ili samo s povrćem.' }),

  // ---- Svakodnevno i brzo ----
  m('prsa-rerna', 'Pileća prsa s povrćem iz rerne', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Krompir', 0.8, 'kg'), i('Paprika', 2, 'kom'), i('Tikvice', 1, 'kom'), i('Luk', 1, 'kom'),
    i('Mrkva', 2, 'kom'), ...z('Ulje', 'So', 'Biber', 'Aleva paprika'),
  ], { notes: 'Sve u jednoj tepsiji.' }),
  m('piletina-gljive', 'Piletina u sosu od gljiva', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Šampinjoni', 400, 'g'), i('Vrhnje za kuhanje', 200, 'ml'), i('Luk', 1, 'kom'),
    ...z('Brašno', 'Ulje', 'So', 'Biber'),
  ]),
  m('stapici', 'Domaći pileći štapići', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Jaja', 2, 'kom'), i('Prezle', 150, 'g'), ...z('Brašno', 'Ulje', 'So'),
  ], { notes: 'Domaći nuggets.' }),
  m('pohani-oslic', 'Pohani oslić s krompir salatom', 'svakodnevno', [
    i('Oslić (smrznuti)', 800, 'g'), i('Jaja', 2, 'kom'), i('Krompir', 1, 'kg'), i('Luk', 1, 'kom'), i('Limun', 1, 'kom'),
    ...z('Brašno', 'Ulje', 'Sirće', 'So'),
  ]),
  m('losos', 'Losos s povrćem', 'svakodnevno', [
    i('Losos', 500, 'g'), i('Brokula', 1, 'kom'), i('Mrkva', 2, 'kom'), i('Krompir', 0.6, 'kg'), i('Limun', 1, 'kom'),
    ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('burgeri', 'Domaći burgeri', 'svakodnevno', [
    i('Mljeveno meso', 600, 'g'), i('Peciva za burger', 1, 'paket'), i('Paradajz', 1, 'kom'), i('Zelena salata', 1, 'glavica'),
    i('Kačkavalj', 100, 'g'), i('Luk', 1, 'kom'), ...z('So', 'Biber'),
  ], { notes: 'Junetina ili piletina.' }),
  m('wrap', 'Pileći wrap', 'svakodnevno', [
    i('Tortilje', 1, 'paket'), i('Pileći file', 500, 'g'), i('Zelena salata', 1, 'glavica'), i('Paradajz', 2, 'kom'),
    i('Kukuruz šećerac', 1, 'konzerva'), i('Kiselo vrhnje', 1, 'kom'), ...z('Aleva paprika', 'Ulje', 'So', 'Biber'),
  ]),
  m('tortilja-pica', 'Tortilja pica', 'svakodnevno', [
    i('Tortilje', 1, 'paket'), i('Pasirani paradajz', 1, 'kom'), i('Kačkavalj', 200, 'g'), i('Šunka', 100, 'g'),
    i('Šampinjoni', 150, 'g'), ...z('Origano'),
  ], { notes: 'Brza pica na tortilji, s pilećom šunkom.' }),
  m('krompir-kajmak', 'Pečeni krompir punjen sirom i kajmakom', 'svakodnevno', [
    i('Krompir', 1.2, 'kg'), i('Sir', 200, 'g'), i('Kajmak', 200, 'g'), i('Mladi luk', 1, 'vezica'), ...z('Ulje', 'So'),
  ]),
  m('riza-povrce', 'Riža s povrćem', 'svakodnevno', [
    i('Riža', 300, 'g'), i('Miješano povrće', 400, 'g'), i('Luk', 1, 'kom'), ...z('Ulje', 'So', 'Vegeta'),
  ], { notes: 'Posno.' }),
  m('tost', 'Tost sendviči', 'svakodnevno', [
    i('Tost hljeb', 1, 'paket'), i('Pileća prsa (narezak)', 200, 'g'), i('Kačkavalj', 200, 'g'),
  ]),
  m('pohovani-kackavalj', 'Pohovani kačkavalj', 'svakodnevno', [
    i('Kačkavalj', 400, 'g'), i('Jaja', 2, 'kom'), i('Prezle', 150, 'g'), ...z('Brašno', 'Ulje'),
  ]),
  m('rizoto-piletina', 'Rižoto s piletinom', 'svakodnevno', [
    i('Pileći file', 500, 'g'), i('Riža', 300, 'g'), i('Luk', 1, 'kom'), i('Mrkva', 1, 'kom'), i('Grašak (smrznuti)', 150, 'g'),
    i('Parmezan', 50, 'g'), ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ]),
  m('rizoto-plodovi', 'Rižoto s plodovima mora', 'svakodnevno', [
    i('Plodovi mora', 500, 'g'), i('Riža', 300, 'g'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Peršun', 1, 'vezica'),
    ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('crni-rizoto', 'Crni rižoto', 'svakodnevno', [
    i('Sipa', 600, 'g'), i('Riža', 300, 'g'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Peršun', 1, 'vezica'),
    ...z('Maslinovo ulje', 'So', 'Biber'),
  ], { notes: 'Od sipe, s njenim crnilom.' }),
  m('doner', 'Domaći pileći döner', 'svakodnevno', [
    i('Pileći file', 700, 'g'), i('Jogurt', 0.2, 'l'), i('Lepinje', 3, 'kom'), i('Paradajz', 2, 'kom'),
    i('Zelena salata', 1, 'glavica'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    ...z('Kumin', 'Aleva paprika', 'Ulje', 'So', 'Biber'),
  ], { notes: 'Kebab u lepinji.' }),
  m('lahmacun', 'Lahmacun', 'svakodnevno', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mljeveno meso', 300, 'g'), i('Luk', 1, 'kom'), i('Paprika', 1, 'kom'),
    i('Paradajz', 2, 'kom'), i('Peršun', 1, 'vezica'), i('Limun', 1, 'kom'), ...z('Ljuta paprika (mljevena)', 'Ulje', 'So'),
  ]),
  m('pide', 'Pide', 'svakodnevno', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Sir', 200, 'g'), i('Mljeveno meso', 300, 'g'), i('Jaja', 1, 'kom'),
    i('Luk', 1, 'kom'), ...z('Ulje', 'So', 'Biber'),
  ], { notes: 'Sa sirom ili mljevenim mesom.' }),
  // Italijanska
  m('lazanje', 'Lazanje', 'svakodnevno', [
    i('Kore za lazanje', 1, 'paket'), i('Mljeveno meso', 600, 'g'), i('Pasirani paradajz', 2, 'kom'), i('Luk', 1, 'kom'),
    i('Mlijeko', 0.5, 'l'), i('Maslac', 50, 'g'), i('Kačkavalj', 200, 'g'), ...z('Brašno', 'Ulje', 'So', 'Biber', 'Origano'),
  ], { days: 2, notes: 'S junetinom.' }),
  m('carbonara', 'Carbonara', 'svakodnevno', [
    i('Špageti', 500, 'g'), i('Goveđa pršuta', 150, 'g'), i('Jaja', 3, 'kom'), i('Parmezan', 80, 'g'), ...z('So', 'Biber'),
  ], { notes: 'S goveđom pršutom ili pilećom šunkom.' }),
  m('tjestenina-tuna', 'Tjestenina s tunom', 'svakodnevno', [
    i('Tjestenina', 500, 'g'), i('Tuna', 2, 'konzerva'), i('Pasirani paradajz', 1, 'kom'), i('Luk', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'So', 'Origano'),
  ]),
  m('tjestenina-povrce', 'Tjestenina s povrćem', 'svakodnevno', [
    i('Tjestenina', 500, 'g'), i('Tikvice', 1, 'kom'), i('Paprika', 1, 'kom'), i('Paradajz', 2, 'kom'), i('Šampinjoni', 200, 'g'),
    i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('tjestenina-pesto', 'Tjestenina s pestom', 'svakodnevno', [
    i('Tjestenina', 500, 'g'), i('Pesto', 1, 'kom'), i('Parmezan', 50, 'g'), ...z('So'),
  ]),
  m('arrabbiata', 'Penne arrabbiata', 'svakodnevno', [
    i('Tjestenina', 500, 'g'), i('Pasirani paradajz', 2, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Ljuta papričica', 2, 'kom'),
    i('Peršun', 1, 'vezica'), ...z('Maslinovo ulje', 'So'),
  ], { notes: 'Ljuti paradajz sos.' }),
  m('njoki', 'Njoki u sosu od sira', 'svakodnevno', [
    i('Njoki', 800, 'g'), i('Vrhnje za kuhanje', 400, 'ml'), i('Kačkavalj', 150, 'g'), i('Parmezan', 50, 'g'),
    ...z('So', 'Biber', 'Muškatni oraščić'),
  ]),
  m('rizoto-gljive', 'Rižoto s gljivama', 'svakodnevno', [
    i('Riža', 300, 'g'), i('Šampinjoni', 500, 'g'), i('Luk', 1, 'kom'), i('Parmezan', 50, 'g'), i('Maslac', 30, 'g'),
    ...z('Ulje', 'So', 'Biber', 'Vegeta'),
  ]),
  m('kaneloni', 'Kaneloni sa špinatom i sirom', 'svakodnevno', [
    i('Kaneloni', 1, 'paket'), i('Špinat (smrznuti)', 500, 'g'), i('Sir', 400, 'g'), i('Jaja', 1, 'kom'),
    i('Pasirani paradajz', 1, 'kom'), i('Kačkavalj', 150, 'g'), ...z('Ulje', 'So', 'Biber', 'Muškatni oraščić'),
  ]),
  // Azijska i indijska
  m('slatko-kisela', 'Slatko-kisela piletina', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Paprika', 2, 'kom'), i('Ananas (konzerva)', 1, 'konzerva'), i('Kečap', 3, 'kašika'),
    i('Soja sos', 3, 'kašika'), i('Riža', 300, 'g'), ...z('Gustin', 'Šećer', 'Sirće', 'Ulje', 'So'),
  ]),
  m('przena-riza', 'Pržena riža s povrćem i jajem', 'svakodnevno', [
    i('Riža', 300, 'g'), i('Miješano povrće', 400, 'g'), i('Jaja', 3, 'kom'), i('Mladi luk', 1, 'vezica'),
    i('Soja sos', 3, 'kašika'), ...z('Ulje', 'So'),
  ], { notes: 'Najbolja od riže kuhane dan prije.' }),
  m('wok', 'Wok rezanci s piletinom', 'svakodnevno', [
    i('Azijski rezanci', 400, 'g'), i('Pileći file', 500, 'g'), i('Paprika', 1, 'kom'), i('Mrkva', 2, 'kom'),
    i('Mladi luk', 1, 'vezica'), i('Soja sos', 4, 'kašika'), i('Đumbir', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Ulje'),
  ]),
  m('teriyaki', 'Piletina teriyaki', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Soja sos', 5, 'kašika'), i('Med', 2, 'kašika'), i('Đumbir', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), i('Susam', 20, 'g'), i('Riža', 300, 'g'), ...z('Gustin', 'Ulje'),
  ], { notes: 'Sos bez mirina i sakea: soja sos, med, đumbir i bijeli luk.' }),
  m('curry', 'Pileći curry s rižom', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Kokosovo mlijeko', 1, 'konzerva'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    i('Đumbir', 1, 'kom'), i('Paradajz pire', 1, 'kom'), i('Riža', 300, 'g'), ...z('Curry', 'Kurkuma', 'Ulje', 'So'),
  ]),
  m('butter-chicken', 'Butter chicken', 'svakodnevno', [
    i('Pileći file', 700, 'g'), i('Jogurt', 0.2, 'l'), i('Pasirani paradajz', 1, 'kom'), i('Slatko vrhnje', 200, 'ml'),
    i('Maslac', 50, 'g'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Đumbir', 1, 'kom'), i('Riža', 300, 'g'),
    ...z('Garam masala', 'Kurkuma', 'Ljuta paprika (mljevena)', 'So'),
  ]),
  m('biryani', 'Pileći biryani', 'svakodnevno', [
    i('Pileći batak i karabatak', 1, 'kg'), i('Riža', 400, 'g'), i('Luk', 3, 'kom'), i('Jogurt', 0.3, 'l'),
    i('Bijeli luk', 1, 'glavica'), i('Đumbir', 1, 'kom'), ...z('Garam masala', 'Kurkuma', 'Lovor', 'Ulje', 'So'),
  ], { days: 2 }),
  m('dal', 'Dal', 'svakodnevno', [
    i('Crveno sočivo', 300, 'g'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Đumbir', 1, 'kom'),
    i('Pasirani paradajz', 1, 'kom'), i('Riža', 250, 'g'), ...z('Kurkuma', 'Kumin', 'Ulje', 'So'),
  ], { days: 2, notes: 'Indijsko sočivo, uz rižu.' }),
  // Meksička
  m('chili', 'Chili con carne', 'svakodnevno', [
    i('Mljeveno meso', 500, 'g'), i('Crveni grah (konzerva)', 2, 'konzerva'), i('Pasirani paradajz', 1, 'kom'),
    i('Luk', 1, 'kom'), i('Paprika', 1, 'kom'), i('Kukuruz šećerac', 1, 'konzerva'), i('Bijeli luk', 1, 'glavica'),
    ...z('Kumin', 'Ljuta paprika (mljevena)', 'Ulje', 'So'),
  ], { days: 2, notes: 'S junetinom i grahom.' }),
  m('fajitas', 'Fajitas s piletinom', 'svakodnevno', [
    i('Pileći file', 600, 'g'), i('Paprika', 3, 'kom'), i('Luk', 1, 'kom'), i('Tortilje', 1, 'paket'), i('Kiselo vrhnje', 1, 'kom'),
    ...z('Kumin', 'Aleva paprika', 'Ulje', 'So'),
  ]),
  m('burrito', 'Burrito', 'svakodnevno', [
    i('Tortilje', 1, 'paket'), i('Mljeveno meso', 400, 'g'), i('Riža', 150, 'g'), i('Crveni grah (konzerva)', 1, 'konzerva'),
    i('Kačkavalj', 150, 'g'), i('Kukuruz šećerac', 1, 'konzerva'), ...z('Kumin', 'Ulje', 'So'),
  ]),
  m('quesadilla', 'Quesadilla', 'svakodnevno', [
    i('Tortilje', 1, 'paket'), i('Kačkavalj', 300, 'g'), i('Pileći file', 300, 'g'), i('Paprika', 1, 'kom'), ...z('Ulje', 'So'),
  ]),
  m('tacos', 'Tacos s mljevenim mesom', 'svakodnevno', [
    i('Tortilje', 1, 'paket'), i('Mljeveno meso', 500, 'g'), i('Paradajz', 2, 'kom'), i('Zelena salata', 1, 'glavica'),
    i('Kačkavalj', 150, 'g'), i('Kiselo vrhnje', 1, 'kom'), ...z('Kumin', 'Aleva paprika', 'So'),
  ]),
  // Bliski istok
  m('saurma', 'Domaća pileća šaurma', 'svakodnevno', [
    i('Pileći file', 700, 'g'), i('Tortilje', 1, 'paket'), i('Jogurt', 0.3, 'l'), i('Bijeli luk', 1, 'glavica'),
    i('Krastavac', 1, 'kom'), i('Paradajz', 2, 'kom'), i('Pomfrit', 500, 'g'),
    ...z('Kumin', 'Kurkuma', 'Aleva paprika', 'Ulje', 'So'),
  ]),
  m('falafel', 'Falafel s humusom', 'svakodnevno', [
    i('Slanutak', 500, 'g'), i('Luk', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), i('Peršun', 1, 'vezica'), i('Tahini', 1, 'kom'),
    i('Limun', 1, 'kom'), i('Lepinje', 2, 'kom'), ...z('Kumin', 'Soda bikarbona', 'Ulje', 'So'),
  ], { notes: `Slanutak: ${soak.toLowerCase()} Za falafel se ne kuha, za humus se kuha.` }),
  m('kabsa', 'Kabsa', 'svakodnevno', [
    i('Pileći batak i karabatak', 1, 'kg'), i('Riža', 400, 'g'), i('Luk', 1, 'kom'), i('Paradajz', 2, 'kom'), i('Mrkva', 1, 'kom'),
    i('Grožđice', 50, 'g'), ...z('Kumin', 'Kurkuma', 'Cimet', 'Karanfilić', 'Lovor', 'Ulje', 'So'),
  ], { days: 2, notes: 'Začinjena riža s piletinom.' }),
  m('maqluba', 'Maqluba', 'svakodnevno', [
    i('Pileći batak i karabatak', 1, 'kg'), i('Riža', 400, 'g'), i('Patlidžan', 2, 'kom'), i('Karfiol', 1, 'kom'),
    i('Krompir', 0.4, 'kg'), ...z('Kurkuma', 'Cimet', 'Ulje', 'So'),
  ], { days: 2, notes: 'Riža, meso i povrće u slojevima, okrenuto iz lonca.' }),
  m('mujaddara', 'Mujaddara', 'svakodnevno', [
    i('Sočivo', 300, 'g'), i('Riža', 200, 'g'), i('Luk', 4, 'kom'), i('Jogurt', 0.5, 'l'), ...z('Kumin', 'Ulje', 'So'),
  ], { notes: 'Riža i sočivo s prženim lukom, uz jogurt.' }),

  // ---- Doručak ----
  m('cimbur', 'Ćimbur', 'dorucak', [
    i('Jaja', 6, 'kom'), i('Luk', 4, 'kom'), i('Jogurt', 0.5, 'l'), ...z('Aleva paprika', 'Ulje', 'So'),
  ], { notes: 'Jaja zapečena na prženom luku.' }),
  m('kacamak', 'Kačamak', 'dorucak', [
    i('Kukuruzno brašno', 0.4, 'kg'), i('Krompir', 0.3, 'kg'), i('Kajmak', 200, 'g'), i('Mlijeko', 0.5, 'l'), ...z('So'),
  ], { notes: 'S kajmakom ili mlijekom.' }),
  m('pura', 'Pura s jogurtom', 'dorucak', [
    i('Palenta', 400, 'g'), i('Jogurt', 1, 'l'), i('Maslac', 50, 'g'), ...z('So'),
  ], { notes: 'Pura je palenta.' }),
  m('cicvara', 'Cicvara', 'dorucak', [
    i('Kajmak', 300, 'g'), i('Sir', 200, 'g'), i('Kukuruzno brašno', 0.15, 'kg'), ...z('So'),
  ], { notes: 'Kajmak, sir i brašno, miješa se dok ne pusti maslo.' }),
  m('popara', 'Popara', 'dorucak', [
    i('Hljeb', 1, 'kom'), i('Mlijeko', 0.5, 'l'), i('Maslo', 50, 'g'), i('Sir', 200, 'g'), ...z('So'),
  ], { notes: 'Hljeb s mlijekom ili vodom i maslom.' }),
  m('peksimeti', 'Peksimeti', 'dorucak', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Jogurt', 0.5, 'l'), i('Jaja', 1, 'kom'), ...z('Ulje', 'So'),
  ], { notes: 'Prženo tijesto.' }),
  m('fritaja', 'Fritaja sa šparogama', 'dorucak', [
    i('Šparoge', 1, 'vezica'), i('Jaja', 6, 'kom'), ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('jaja-oko', 'Jaja na oko', 'dorucak', [i('Jaja', 6, 'kom'), ...z('Ulje', 'So')]),
  m('omlet', 'Omlet', 'dorucak', [
    i('Jaja', 6, 'kom'), i('Sir', 100, 'g'), i('Paprika', 1, 'kom'), i('Paradajz', 1, 'kom'), ...z('Ulje', 'So'),
  ], { notes: 'Sa sirom ili povrćem.' }),
  m('jaja-sudzuka', 'Jaja sa sudžukom', 'dorucak', [i('Jaja', 6, 'kom'), i('Sudžuka', 150, 'g'), ...z('Ulje')]),
  m('menemen', 'Menemen', 'dorucak', [
    i('Jaja', 6, 'kom'), i('Paprika', 2, 'kom'), i('Paradajz', 3, 'kom'), i('Luk', 1, 'kom'),
    ...z('Ljuta paprika (mljevena)', 'Ulje', 'So'),
  ], { notes: 'Jaja s paprikom i paradajzom.' }),
  m('shakshuka', 'Shakshuka', 'dorucak', [
    i('Jaja', 6, 'kom'), i('Pasirani paradajz', 1, 'kom'), i('Paprika', 1, 'kom'), i('Luk', 1, 'kom'),
    i('Bijeli luk', 1, 'glavica'), ...z('Kumin', 'Aleva paprika', 'Maslinovo ulje', 'So'),
  ], { notes: 'Jaja u paradajz sosu.' }),
  m('cilbir', 'Čilbir', 'dorucak', [
    i('Jaja', 4, 'kom'), i('Jogurt', 0.4, 'l'), i('Bijeli luk', 1, 'glavica'), i('Maslac', 30, 'g'), ...z('Aleva paprika', 'So'),
  ], { notes: 'Poširana jaja s jogurtom i maslacem s paprikom.' }),
  m('mekike', 'Mekike', 'dorucak', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Jogurt', 0.3, 'l'), i('Sir', 200, 'g'), ...z('Ulje', 'So'),
  ]),
  m('priganice', 'Priganice', 'dorucak', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mlijeko', 0.3, 'l'), i('Jaja', 1, 'kom'), i('Med', 1, 'kom'),
    ...z('Ulje', 'So'),
  ]),
  m('przenice', 'Prženice', 'dorucak', [
    i('Hljeb', 1, 'kom'), i('Jaja', 4, 'kom'), i('Mlijeko', 0.2, 'l'), ...z('Ulje', 'So'),
  ], { notes: 'Hljeb umočen u jaja.' }),
  m('americke-palacinke', 'Američke palačinke', 'dorucak', [
    i('Brašno', 0.25, 'kg'), i('Jaja', 2, 'kom'), i('Mlijeko', 0.3, 'l'), i('Prašak za pecivo', 1, 'paket'),
    i('Maslac', 30, 'g'), i('Med', 1, 'kom'), ...z('Šećer', 'Ulje'),
  ]),
  m('pogacice', 'Domaće pogačice sa sirom', 'dorucak', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Jogurt', 0.3, 'l'), i('Sir', 300, 'g'), i('Jaja', 1, 'kom'),
    i('Margarin', 100, 'g'), ...z('Ulje', 'So'),
  ]),
  m('domace-kifle', 'Domaće kifle', 'dorucak', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mlijeko', 0.3, 'l'), i('Jaja', 1, 'kom'), i('Margarin', 100, 'g'),
    ...z('Šećer', 'Ulje', 'So'),
  ]),
  m('zobena-voce', 'Zobena kaša s voćem', 'dorucak', [
    i('Zobene pahuljice', 150, 'g'), i('Mlijeko', 0.5, 'l'), i('Banane', 2, 'kom'), i('Jagode', 200, 'g'), i('Med', 2, 'kašika'),
  ]),

  // ---- Salate ----
  m('paradajz-salata', 'Paradajz salata', 'salata', [
    i('Paradajz', 4, 'kom'), i('Luk', 1, 'kom'), ...z('Ulje', 'Sirće', 'So'),
  ]),
  m('tarator', 'Tarator', 'salata', [
    i('Krastavac', 2, 'kom'), i('Jogurt', 0.5, 'l'), i('Bijeli luk', 1, 'glavica'), ...z('Ulje', 'So'),
  ], { notes: 'Krastavac s jogurtom.' }),
  m('pecene-paprike', 'Pečene paprike s bijelim lukom', 'salata', [
    i('Paprika', 8, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Ulje', 'Sirće', 'So'),
  ]),
  m('urnebes', 'Urnebes salata', 'salata', [
    i('Sir', 300, 'g'), i('Kiselo vrhnje', 1, 'kom'), i('Bijeli luk', 1, 'glavica'),
    ...z('Ljuta paprika (mljevena)', 'Aleva paprika', 'Ulje', 'So'),
  ]),
  m('ruska-salata', 'Ruska salata', 'salata', [
    i('Krompir', 0.6, 'kg'), i('Mrkva', 2, 'kom'), i('Grašak (smrznuti)', 200, 'g'), i('Kisele krastavice', 1, 'kom'),
    i('Pileći file', 300, 'g'), i('Jaja', 3, 'kom'), i('Majoneza', 1, 'kom'), ...z('So', 'Biber'),
  ], { notes: 'S piletinom, bez šunke.' }),
  m('cezar', 'Cezar salata s piletinom', 'salata', [
    i('Pileći file', 400, 'g'), i('Zelena salata', 1, 'glavica'), i('Parmezan', 50, 'g'), i('Tost hljeb', 1, 'paket'),
    i('Majoneza', 1, 'kom'), i('Limun', 1, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('grcka', 'Grčka salata', 'salata', [
    i('Paradajz', 3, 'kom'), i('Krastavac', 1, 'kom'), i('Paprika', 1, 'kom'), i('Luk', 1, 'kom'), i('Feta sir', 200, 'g'),
    i('Masline', 100, 'g'), ...z('Maslinovo ulje', 'Origano', 'So'),
  ]),
  m('kisir', 'Kisir', 'salata', [
    i('Bulgur', 200, 'g'), i('Paradajz', 2, 'kom'), i('Krastavac', 1, 'kom'), i('Peršun', 2, 'vezica'),
    i('Mladi luk', 1, 'vezica'), i('Limun', 1, 'kom'), i('Paradajz pire', 1, 'kom'), ...z('Suha nana', 'Maslinovo ulje', 'So'),
  ], { notes: 'Ili tabbouleh: bulgur s povrćem i puno peršuna.' }),
  m('salata-grah', 'Salata od graha', 'salata', [
    i('Crveni grah (konzerva)', 2, 'konzerva'), i('Luk', 1, 'kom'), ...z('Ulje', 'Sirće', 'So', 'Biber'),
  ]),
  m('salata-cvekla', 'Salata od cvekle', 'salata', [i('Cvekla', 4, 'kom'), ...z('Ulje', 'Sirće', 'So')]),
  m('salata-mrkva', 'Salata od mrkve', 'salata', [i('Mrkva', 5, 'kom'), i('Limun', 1, 'kom'), ...z('Ulje', 'So')]),
  m('riza-tuna', 'Riža salata s tunom', 'salata', [
    i('Riža', 250, 'g'), i('Tuna', 2, 'konzerva'), i('Kukuruz šećerac', 1, 'konzerva'), i('Kisele krastavice', 1, 'kom'),
    i('Majoneza', 1, 'kom'), ...z('So'),
  ]),
  m('coleslaw', 'Coleslaw', 'salata', [
    i('Kupus', 0.5, 'glavica'), i('Mrkva', 2, 'kom'), i('Majoneza', 1, 'kom'), i('Kiselo vrhnje', 1, 'kom'),
    ...z('Sirće', 'Šećer', 'So'),
  ]),

  // ---- Prilozi ----
  m('pire', 'Pire krompir', 'prilog', [i('Krompir', 1, 'kg'), i('Mlijeko', 0.2, 'l'), i('Maslac', 50, 'g'), ...z('So')]),
  m('pekarski', 'Pekarski krompir', 'prilog', [
    i('Krompir', 1.2, 'kg'), i('Luk', 1, 'kom'), ...z('Ulje', 'So', 'Biber', 'Ruzmarin'),
  ]),
  m('mladi-krompir', 'Mladi krompir s peršunom', 'prilog', [
    i('Krompir', 1, 'kg'), i('Peršun', 1, 'vezica'), i('Maslac', 30, 'g'), ...z('So'),
  ]),
  m('pomfrit', 'Pomfrit', 'prilog', [i('Pomfrit', 750, 'g'), ...z('Ulje', 'So')]),
  m('kuhana-riza', 'Kuhana riža', 'prilog', [i('Riža', 300, 'g'), ...z('Ulje', 'So')]),
  m('grilovano-povrce', 'Grilovano povrće', 'prilog', [
    i('Tikvice', 2, 'kom'), i('Patlidžan', 1, 'kom'), i('Paprika', 2, 'kom'), i('Šampinjoni', 250, 'g'),
    ...z('Maslinovo ulje', 'So', 'Biber'),
  ]),
  m('kuhano-povrce', 'Kuhano povrće', 'prilog', [
    i('Mrkva', 3, 'kom'), i('Grašak (smrznuti)', 200, 'g'), i('Brokula', 1, 'kom'), i('Maslac', 30, 'g'), ...z('So'),
  ], { notes: 'Mrkva, grašak, brokula.' }),
  m('pecene-tikvice', 'Pečene tikvice', 'prilog', [
    i('Tikvice', 4, 'kom'), i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'So', 'Origano'),
  ]),
  m('dalmatinska-blitva', 'Dalmatinska blitva s krompirom', 'prilog', [
    i('Blitva', 2, 'vezica'), i('Krompir', 0.8, 'kg'), i('Bijeli luk', 1, 'glavica'), ...z('Maslinovo ulje', 'So'),
  ]),
  m('bulgur-pilav', 'Bulgur pilav', 'prilog', [
    i('Bulgur', 300, 'g'), i('Luk', 1, 'kom'), i('Paprika', 1, 'kom'), i('Paradajz pire', 1, 'kom'), i('Maslac', 30, 'g'),
    ...z('Ulje', 'So', 'Biber'),
  ]),
  m('pilav-slanutak', 'Pilav sa slanutkom', 'prilog', [
    i('Riža', 300, 'g'), i('Slanutak', 150, 'g'), i('Maslac', 50, 'g'), ...z('So'),
  ], { notes: `Slanutak: ${soak.toLowerCase()}` }),
  m('proja', 'Proja', 'prilog', [
    i('Kukuruzno brašno', 0.5, 'kg'), i('Jaja', 2, 'kom'), i('Jogurt', 0.5, 'l'), i('Sir', 200, 'g'),
    i('Prašak za pecivo', 1, 'paket'), ...z('Ulje', 'So'),
  ], { notes: 'Kukuruzni hljeb.' }),

  // ---- Slatko: kolači sa šerbetom ----
  m('ruzice', 'Ružice', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Jaja', 2, 'kom'), i('Margarin', 200, 'g'), i('Kiselo vrhnje', 1, 'kom'), i('Orasi', 200, 'g'),
    i('Šećer', 1, 'kg'), i('Prašak za pecivo', 1, 'paket'), i('Limun', 1, 'kom'),
  ]),
  m('sampite', 'Šampite', 'slatko', [
    i('Lisnato tijesto', 2, 'paket'), i('Jaja', 8, 'kom'), i('Šećer', 0.5, 'kg'), i('Limun', 1, 'kom'),
    i('Vanilin šećer', 1, 'paket'), i('Šećer u prahu', 1, 'paket'),
  ], { notes: 'Pjena od bjelanaca sa šećernim sirupom.' }),
  m('kadaif', 'Kadaif', 'slatko', [
    i('Kadaif tijesto', 1, 'paket'), i('Orasi', 300, 'g'), i('Maslac', 200, 'g'), i('Šećer', 0.8, 'kg'), i('Limun', 1, 'kom'),
  ]),
  m('tulumbe', 'Tulumbe', 'slatko', [
    i('Brašno', 0.3, 'kg'), i('Maslac', 100, 'g'), i('Jaja', 4, 'kom'), i('Šećer', 0.8, 'kg'), i('Limun', 1, 'kom'), ...z('Ulje'),
  ]),
  m('gurabije', 'Gurabije', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Margarin', 250, 'g'), i('Jaja', 2, 'kom'), i('Šećer u prahu', 1, 'paket'),
    i('Vanilin šećer', 1, 'paket'), i('Šećer', 0.5, 'kg'),
  ]),
  m('ravanija', 'Ravanija', 'slatko', [
    i('Griz', 250, 'g'), i('Jaja', 5, 'kom'), i('Šećer', 0.7, 'kg'), i('Prašak za pecivo', 1, 'paket'), i('Orasi', 100, 'g'),
    i('Limun', 1, 'kom'),
  ]),
  m('sekerpare', 'Šekerpare', 'slatko', [
    i('Brašno', 0.4, 'kg'), i('Griz', 100, 'g'), i('Maslac', 200, 'g'), i('Jaja', 2, 'kom'), i('Šećer', 0.6, 'kg'),
    i('Prašak za pecivo', 1, 'paket'), i('Lješnjaci', 50, 'g'), i('Limun', 1, 'kom'),
  ]),
  m('hosmerim', 'Hošmerim', 'slatko', [
    i('Sir', 400, 'g'), i('Griz', 150, 'g'), i('Šećer', 0.3, 'kg'), i('Maslac', 50, 'g'),
  ], { notes: 'Slatko od mladog sira i griza.' }),
  m('kunefe', 'Künefe', 'slatko', [
    i('Kadaif tijesto', 1, 'paket'), i('Mozzarella', 300, 'g'), i('Maslac', 150, 'g'), i('Šećer', 0.4, 'kg'),
    i('Pistacije', 50, 'g'), i('Limun', 1, 'kom'),
  ]),
  m('revani', 'Revani', 'slatko', [
    i('Griz', 250, 'g'), i('Jaja', 5, 'kom'), i('Jogurt', 0.3, 'l'), i('Šećer', 0.7, 'kg'), i('Prašak za pecivo', 1, 'paket'),
    i('Limun', 1, 'kom'),
  ]),
  m('halva', 'Halva od brašna', 'slatko', [
    i('Brašno', 0.3, 'kg'), i('Maslac', 150, 'g'), i('Šećer', 0.3, 'kg'), i('Orasi', 100, 'g'),
  ]),

  // ---- Slatko: pite i kolači ----
  m('jabukovaca', 'Jabukovača', 'slatko', [
    i('Jufke', 1, 'paket'), i('Jabuke', 10, 'kom'), i('Šećer', 0.2, 'kg'), i('Orasi', 100, 'g'), ...z('Cimet', 'Ulje'),
  ], { notes: 'Pita od jabuka.' }),
  m('bundevara', 'Bundevara', 'slatko', [
    i('Jufke', 1, 'paket'), i('Bundeva', 1.5, 'kg'), i('Šećer', 0.2, 'kg'), i('Orasi', 100, 'g'), ...z('Cimet', 'Ulje'),
  ], { notes: 'Pita od bundeve.' }),
  m('pita-visnje', 'Pita s višnjama', 'slatko', [
    i('Jufke', 1, 'paket'), i('Višnje', 600, 'g'), i('Šećer', 0.2, 'kg'), i('Griz', 50, 'g'), ...z('Ulje'),
  ]),
  m('lijena-jabuke', 'Lijena pita s jabukama', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Margarin', 250, 'g'), i('Jaja', 2, 'kom'), i('Šećer', 0.3, 'kg'), i('Jabuke', 8, 'kom'),
    i('Prašak za pecivo', 1, 'paket'), i('Vanilin šećer', 2, 'paket'), ...z('Cimet'),
  ]),
  m('orahnjaca', 'Orahnjača', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mlijeko', 0.25, 'l'), i('Jaja', 2, 'kom'), i('Maslac', 100, 'g'),
    i('Orasi', 300, 'g'), i('Šećer', 0.25, 'kg'), i('Vanilin šećer', 1, 'paket'),
  ]),
  m('makovnjaca', 'Makovnjača', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mlijeko', 0.25, 'l'), i('Jaja', 2, 'kom'), i('Maslac', 100, 'g'),
    i('Mak', 300, 'g'), i('Šećer', 0.25, 'kg'), i('Vanilin šećer', 1, 'paket'),
  ]),
  m('krempita', 'Krempita', 'slatko', [
    i('Lisnato tijesto', 2, 'paket'), i('Mlijeko', 1, 'l'), i('Jaja', 6, 'kom'), i('Šećer', 0.3, 'kg'), i('Puding', 2, 'paket'),
    i('Slatko vrhnje', 200, 'ml'), i('Vanilin šećer', 2, 'paket'), i('Šećer u prahu', 1, 'paket'),
  ]),
  m('kolac-voce', 'Kolač s voćem', 'slatko', [
    i('Jaja', 4, 'kom'), i('Šećer', 0.2, 'kg'), i('Brašno', 0.2, 'kg'), i('Prašak za pecivo', 1, 'paket'),
    i('Puding', 1, 'paket'), i('Mlijeko', 0.5, 'l'), i('Jagode', 400, 'g'),
  ], { notes: 'Biskvit s kremom i sezonskim voćem.' }),
  m('rolat', 'Rolat', 'slatko', [
    i('Jaja', 5, 'kom'), i('Šećer', 0.15, 'kg'), i('Brašno', 0.15, 'kg'), i('Džem', 1, 'kom'),
  ], { notes: 'Biskvitni, s kremom ili džemom.' }),
  m('raffaello', 'Raffaello kolač', 'slatko', [
    i('Jaja', 6, 'kom'), i('Šećer', 0.3, 'kg'), i('Brašno', 0.1, 'kg'), i('Kokos', 300, 'g'), i('Mlijeko', 0.5, 'l'),
    i('Maslac', 250, 'g'), i('Slatko vrhnje', 200, 'ml'), i('Prašak za pecivo', 1, 'paket'),
  ]),
  m('cokoladna-torta', 'Čokoladna torta', 'slatko', [
    i('Jaja', 6, 'kom'), i('Šećer', 0.3, 'kg'), i('Brašno', 0.2, 'kg'), i('Kakao', 1, 'paket'),
    i('Čokolada za kuhanje', 200, 'g'), i('Maslac', 200, 'g'), i('Slatko vrhnje', 400, 'ml'), i('Prašak za pecivo', 1, 'paket'),
  ]),
  m('tiramisu', 'Tiramisu', 'slatko', [
    i('Piškote', 2, 'paket'), i('Mascarpone', 500, 'g'), i('Jaja', 4, 'kom'), i('Šećer', 0.15, 'kg'), i('Kafa', 1, 'paket'),
    i('Kakao', 1, 'paket'),
  ], { notes: 'Bez alkohola: piškote se umaču samo u kafu.' }),
  m('cizkejk', 'Čizkejk', 'slatko', [
    i('Keks', 2, 'paket'), i('Maslac', 100, 'g'), i('Krem sir', 600, 'g'), i('Kiselo vrhnje', 1, 'kom'), i('Jaja', 3, 'kom'),
    i('Šećer', 0.2, 'kg'), i('Vanilin šećer', 1, 'paket'), i('Džem', 1, 'kom'),
  ]),

  // ---- Slatko: sitni kolači ----
  m('vanilice', 'Vanilice', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Margarin', 250, 'g'), i('Jaja', 1, 'kom'), i('Šećer', 0.1, 'kg'), i('Džem', 1, 'kom'),
    i('Vanilin šećer', 2, 'paket'), i('Šećer u prahu', 1, 'paket'),
  ]),
  m('medenjaci', 'Medenjaci', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Med', 1, 'kom'), i('Šećer', 0.2, 'kg'), i('Jaja', 2, 'kom'), i('Maslac', 100, 'g'),
    ...z('Soda bikarbona', 'Cimet', 'Karanfilić'),
  ]),
  m('puslice', 'Puslice', 'slatko', [i('Jaja', 4, 'kom'), i('Šećer', 0.25, 'kg')], { notes: 'Od bjelanaca.' }),
  m('krofne', 'Krofne', 'slatko', [
    i('Brašno', 0.5, 'kg'), i('Kvasac', 1, 'paket'), i('Mlijeko', 0.25, 'l'), i('Jaja', 2, 'kom'), i('Maslac', 50, 'g'),
    i('Džem', 1, 'kom'), i('Šećer u prahu', 1, 'paket'), ...z('Ulje', 'Šećer', 'So'),
  ]),
  m('mafini', 'Mafini', 'slatko', [
    i('Brašno', 0.3, 'kg'), i('Jaja', 2, 'kom'), i('Mlijeko', 0.2, 'l'), i('Šećer', 0.15, 'kg'), i('Prašak za pecivo', 1, 'paket'),
    i('Čokolada', 1, 'kom'), ...z('Ulje'),
  ]),
  m('banana-kruh', 'Banana kruh', 'slatko', [
    i('Banane', 3, 'kom'), i('Brašno', 0.25, 'kg'), i('Jaja', 2, 'kom'), i('Šećer', 0.1, 'kg'), i('Maslac', 100, 'g'),
    i('Prašak za pecivo', 1, 'paket'), i('Orasi', 50, 'g'), ...z('Cimet'),
  ]),

  // ---- Za bebu (bez soli i šećera) ----
  m('pire-mrkva-krompir', 'Pire od mrkve i krompira', 'beba', [i('Mrkva', 2, 'kom'), i('Krompir', 0.2, 'kg')], { forBaby: true }),
  m('kasica-bundeva', 'Kašica od bundeve', 'beba', [i('Bundeva', 0.3, 'kg')], { forBaby: true }),
  m('pire-batat', 'Pire od batata', 'beba', [i('Batat', 0.3, 'kg')], { forBaby: true }),
  m('teletina-beba', 'Teletina s povrćem (beba)', 'beba', [
    i('Teletina', 150, 'g'), i('Krompir', 0.2, 'kg'), i('Mrkva', 1, 'kom'), i('Tikvice', 1, 'kom'),
  ], { forBaby: true }),
  m('riba-beba', 'Riba s krompirom (beba)', 'beba', [
    i('Oslić (smrznuti)', 150, 'g'), i('Krompir', 0.2, 'kg'), i('Mrkva', 1, 'kom'), ...z('Maslinovo ulje'),
  ], { forBaby: true, notes: 'Oslić, pažljivo očistiti od kostiju.' }),
  m('mlijecna-riza', 'Mliječna riža', 'beba', [i('Riža', 100, 'g'), i('Mlijeko', 0.5, 'l')], { forBaby: true }),
  m('griz-beba', 'Griz s mlijekom', 'beba', [i('Griz', 50, 'g'), i('Mlijeko', 0.3, 'l')], { forBaby: true }),
  m('jabuka-kruska', 'Kašica od jabuke i kruške', 'beba', [i('Jabuke', 2, 'kom'), i('Kruške', 2, 'kom')], { forBaby: true }),
  m('banana-keks', 'Banana s dječijim keksom', 'beba', [i('Banane', 1, 'kom'), i('Dječiji keks', 1, 'paket')], {
    forBaby: true,
  }),
  m('jogurt-voce', 'Jogurt s voćem', 'beba', [i('Jogurt', 0.2, 'l'), i('Banane', 1, 'kom')], { forBaby: true }),
  m('supa-beba', 'Supa od povrća (beba)', 'beba', [
    i('Mrkva', 2, 'kom'), i('Krompir', 0.2, 'kg'), i('Tikvice', 1, 'kom'), i('Korijen peršuna', 1, 'kom'),
  ], { forBaby: true, notes: 'Bez soli.' }),
  m('tjestenina-beba', 'Sitna tjestenina s povrćem', 'beba', [
    i('Rezanci za supu', 100, 'g'), i('Mrkva', 1, 'kom'), i('Tikvice', 1, 'kom'), ...z('Maslinovo ulje'),
  ], { forBaby: true }),
  m('palacinke-banana', 'Palačinke od banane i jajeta', 'beba', [i('Banane', 2, 'kom'), i('Jaja', 2, 'kom')], {
    forBaby: true,
  }),
  m('cuftice-beba', 'Parene ćuftice', 'beba', [
    i('Pileći file', 300, 'g'), i('Mrkva', 1, 'kom'), i('Krompir', 0.1, 'kg'),
  ], { forBaby: true, notes: 'Piletina ili teletina, bez soli.' }),
];

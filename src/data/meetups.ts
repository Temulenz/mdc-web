// Эх сурвалж: Drive / Social Project / 3. Mongolian Data Club /
// 2. Уулзалт/Data MeetUp / Data Meetup_2023, 2024.xlsx
export type Meetup = {
  number: number;
  year: 2023 | 2024;
  date: string;
  speaker: string;
  role: string;
  topic: string;
  facebook?: string;
};

// Excel файлд илтгэгчийн албан тушаалын багана байхгүй. Тиймээс баталгаатай
// мэдээлэл байхгүй мөрүүдэд «Илтгэгч» гэсэн үүргийг л харуулна.
export const meetups: Meetup[] = [
  { number: 1, year: 2023, date: '2023.01.31', speaker: 'Г.Амарсанаа', role: 'Өгөгдлийн инженер, шинжээч', topic: 'Нээлттэй өгөгдлийн сайн туршлага МУИС-ийн жишээ нь дээр', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02XwbxmHbVDcyfdzeY54G2EVSEfh4UKbxuVCAxAHE46TPXfZiRzh7YbR5pRVUciUVal' },
  { number: 2, year: 2023, date: '2023.02.28', speaker: 'Б.Дэлгэрмаа', role: 'Илтгэгч', topic: 'Нийгмийн асуудлыг шийдвэрлэхэд өгөгдөлд түшиглэсэн төслийг санаачлах, төлөвлөх, удирдах жор: Та хэрхэн хувь нэмэр оруулж болох вэ?', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02Cyy6B6Sy9N8SzVCMEN8HKgJKj1GW5FAkyF8BaGhvoEgLt3v2hjz8B8AmyzzjYeL5l' },
  { number: 3, year: 2023, date: '2023.03.31', speaker: 'Ю.Буд', role: 'Илтгэгч', topic: 'Өгөгдлөөр түүх өгүүлэхэд “data infrastructure” яагаад чухал вэ?', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02sM1kZn924vevR3sWSFAMXaujm3QGdnrweVPBNUgnADARoNULoJnheZ9ZQTLM3i9Tl' },
  { number: 4, year: 2023, date: '2023.04.28', speaker: 'Сэтгүүлчдийн уулзалт', role: 'Тусгай уулзалт', topic: 'ТӨК-ийн өгөгдөлд нэвтрэхүй', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02AB2V2iPE1zYnvepMbcvdseaKu9oTXChC1CXXxvZeAvaUBzHv53bK8drCtrwptzVZl' },
  { number: 5, year: 2023, date: '2023.05.31', speaker: 'Исаак Ким', role: 'Илтгэгч', topic: 'Ухаалаг хот ба нээлттэй өгөгдөл', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02BrzFQWP4mQaynsgkfA5XVFuivD1rw7Rmga4tG5RB5CaFrn3ug7TjMJQikEJZ4rJjl' },
  { number: 6, year: 2023, date: '2023.06.30', speaker: 'З.Туяа', role: 'Түншлэл, хамтын ажиллагаа хариуцсан менежер', topic: 'Хот төлөвлөлтөд дататай оролцъё', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02GZacfdJUX2wD3Kmj9nM7ieazpD6beXBneM4Bxj5SS1YFdCeFKzjeLG4nxtmWcrql' },
  { number: 7, year: 2023, date: '2023.07.31', speaker: 'Чөлөөт уулзалт', role: 'Нэтворкинг', topic: 'Нэтворкинг' },
  { number: 8, year: 2023, date: '2023.08.31', speaker: 'З.Цэлмэг, З.Энхбаяр', role: 'Илтгэгчид', topic: 'Нийслэлийн төсвийн өгөгдлийг шинжлэх туршлагаа хуваалцах нь', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid0vJ3CNrET1JnCm78vH23wixAeNzLMnWWPpMmPCLeQBf8xXgFhzLuwPNkrRNbtRRVnl' },
  { number: 9, year: 2023, date: '2023.09.29', speaker: 'Л.Бямбацэцэг', role: 'Илтгэгч', topic: 'Орон зайн нээлттэй өгөгдлийг ашиглах нь', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02GEgdy1YptSdfRuVS5dUQqEKgiyqdsGfpHyDLSp3V1bndvTqT6jRaWREkupDqvKtrl' },
  { number: 10, year: 2023, date: '2023.10.31', speaker: 'Stefaan Verhulst', role: 'Илтгэгч', topic: 'Data collaboration for public good', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid024YAGJ8TmQf9AVvwF6QezAKJHAtFShrp5AfE8XauzQM2vparKTaiWVA9sMY6nHsyAl' },
  { number: 11, year: 2023, date: '2023.11.24', speaker: 'С.Энхтүвшин', role: 'Илтгэгч', topic: 'Өгөгдлийг шинжлэхэд анхаарах асуудлууд ба дата шинжээчийн үүрэг', facebook: 'https://www.facebook.com/reel/262976923435946' },
  { number: 12, year: 2023, date: '2023.12.28', speaker: 'Annual Data Meetup 2023', role: 'Жилийн уулзалт', topic: 'Өгөгдлийн баялгийг бүтээх нь', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid0zcM6ttoh9aLGye9NHEwQsgqCAiU7ze6J3EGNkGRhK2qLfNSc1FyYZbSDfRNYVvx9l' },
  { number: 13, year: 2024, date: '2024.02.29', speaker: 'Samuel S Lee', role: 'Илтгэгч', topic: 'Мянганы сорилтын корпорацын АНУ дахь төв оффисын дата аналитикийн дэд захирал', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02oNaficvktHvU87YqAHqtU5taJw45S933k36pqM6D5nT1XqXJXmV97ymHG5ncvMvYl' },
  { number: 14, year: 2024, date: '2024.05.31', speaker: 'Д.Бадамдаш', role: 'Илтгэгч', topic: '“Монгол Улсын сонгууль 1992–2021” эмхэтгэлийн танилцуулга', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid0jL2ZwQroGd2qGdHiKdDYfLtrMCLXimS5uuTQuKYpbLLZNmMFKoWG4ABCAtmzTUUl' },
  { number: 15, year: 2024, date: '2024.04.30', speaker: 'Simone Bocca', role: 'Илтгэгч', topic: 'Data quality and interoperability: a methodology for knowledge graph construction', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid0BnQFMywbNAtuaouMsyp9xz3iLBL3EWNsfrzQARbycwMtKt2tbCXEM8aLuyMoFZyQl' },
  { number: 16, year: 2024, date: '2024.06.06', speaker: 'Д.Цэрэнжав', role: 'Зөвлөх', topic: 'Төрийн цахим платформууд дахь өгөгдлийн чанар, хүртээмж', facebook: 'https://www.facebook.com/MongolianDataClub/posts/pfbid02SDc4UQqipFjAQdXXQiMDiNxCGHPwZKcajMNrwTu1mVMgGq9WW2Xkzpv1VC59pHcfl' },
  { number: 17, year: 2024, date: '2024.07.05', speaker: 'Гишүүдийн чөлөөт уулзалт', role: 'Чөлөөт уулзалт', topic: 'Сэдэв тэмдэглэгдээгүй' },
  { number: 18, year: 2024, date: '2024.09.06', speaker: 'Э.Пүрэвдорж', role: 'Илтгэгч', topic: 'Худалдааны салбар дахь их өгөгдөл ба хүнсний аюулгүй байдал' },
];

// Демо: илтгэгч тус бүрийн жинхэнэ хөрөг иртэл бүгдэд Г.Амарсанаагийн profile зургийг ашиглана.
export const meetupDemoAvatar = {
  src: '/media/meetups/amarsanaa-profile.png',
  alt: 'Др. Г. Амарсанаагийн profile зураг — бусад илтгэгчийн түр демо зураг',
};

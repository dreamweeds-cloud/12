import { MenuItem } from '../types';

export const CATEGORIES = [
  { id: 'all', name: '전체 메뉴', icon: 'Sparkles' },
  { id: 'cake', name: '케이크 / 파티팩', icon: 'Cake' },
  { id: 'beverage', name: '음료 / 차 / 라떼', icon: 'Coffee' },
  { id: 'bingsoo', name: '빙수 / 프라페', icon: 'IceCream' },
  { id: 'dessert', name: '스콘 / 디저트 / 마카롱', icon: 'Cookie' },
  { id: 'coffee_beans', name: '원두 / 스틱커피', icon: 'Bean' },
] as const;

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: '망고생',
    price: 38000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F3%2F16%2Fs2meuIlSKNfIT0LHb-c-DhrIHFk8IcUrHImNwzSj1IUesgpCZntgzSfN13LBuLUs2prIalAXxc81GPKCLKt2zDNkiGQ6RfrFBteHx3GLYyA%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm2',
    name: '피치생',
    price: 38000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F1%2FQPs2nYxmTALHDJb9A52ybRH-AymmUls8r6peIL1JI0uMoNjjnujDpJMF4bXHwoNrU8Y7DDMzcke-7Ik7fOsViZRw0v6lFYUopG9fAv6HK98%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm3',
    name: '금귤생',
    price: 38000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F1%2FqCsBBRtomhNRZUlOoEtrC7W6Ee-V5D04Glo-QzDq2R_At2aTRFhhaFdk-zX9Zl-1ygYLHP2Pz8_e4544NTEJDP425Us2Il-0_9m6FO0Dpmg%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm4',
    name: '멜론 주스 R',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F5%2F20%2FcEe01vFmmuPLcz0EcDGdVM47LLMIE3OBJ1KRWAtIXLyZjDDmM9-2_uf0q2d5IWX0LuSfR-Jzffj48Zmo_hmCyalpWgSxYQ7S-e33qkA3zOM%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm5',
    name: '샤인 청포도 주스 R',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F5%2F20%2FZaTSa7lCd9asaP4fW3raqnmw4W_1DQHWJcWoxrBBHN4SbDmUnM9CCyy79xs19ReVGGytZ4uMisMKRoILM_OMweEFeVP076l3ltAWIwXjmpM%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm6',
    name: '샤인생',
    price: 39000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2FHrpzoGzOg6H5WdOfcaExzhCv3sMAU811INa_naY9o5y45Ktvqh0rFPoN9bNUWkQ91OC38IVNCNQbASiDmopFaqFStYIIyA0jTl8-MC4tMDo%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm7',
    name: '우리 팥 빙수',
    price: 12500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F30%2FmQjWZLuoEkNxUZwkyf4NCV9so8CrcewVNCLLzwxjBNn_xIHHbvtu56JMGgI7b4IpjDQaY_wVHNtCd_42YfpE-JbH3xsEsZ7TOKglNz3UvOA%3D.jpg',
    category: 'bingsoo'
  },
  {
    id: 'm8',
    name: '애플망고 빙수',
    price: 14500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F30%2FnVz6Nnz91JEPulpZdwT4EfjeVi-Pt7aJ_V1niAuNDVFA0v1a46xyLymkzJ3BbtndZgmMPYk2mJfCdv8w5Hibd_k5LYGXxBE_6sYL3ZIrRtw%3D.jpg',
    category: 'bingsoo'
  },
  {
    id: 'm9',
    name: '흑임자 팥 빙수',
    price: 12500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F30%2FWllHXLAFqQKa4J2YlMbgFb3yGE1KAVZ4aazOow3RKPk9WI8SY5Ay-Otf5OOhVJWrYnBK1ozyLnnQEpeLML2ihVJkthBBOAUoq0EPfymU3aQ%3D.jpg',
    category: 'bingsoo'
  },
  {
    id: 'm10',
    name: '[MAX SIZE] 레몬 아샷추',
    price: 5700,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2F_naqZ4WRfjW4WkACxI7m1L3n_o11SqBjyV9psAu5MKvFE1KfvVCXo6ryP95LJqUSt_jbb2NDYXP1lnGd0rAlUAdTMbv0YxAtAEU7fckeu_4%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm11',
    name: '[MAX SIZE] 피치 아샷추',
    price: 5700,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2025%2F4%2F18%2FnVwEdagoWGKy56sBYowkk8MDxXwW2A4eVojiknUmg3LIG3ObV0oX65K7tio9Ct0ipeon5ocXUIEhpzBpO1mk-L07sxayUNqqnawfwtNv0RM%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm12',
    name: '우베 카페 라떼 R',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F6%2F7A8UfQC1CLjchJvJ0Kinxum_1pmFrTcnSenyCqY6yumdykoSWW0DekOwH_EMpJsS_pO9grOVA7JZRCWuvL1vqXlDXXgncMeiYXbvhlkCUJw%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm13',
    name: '우베 카페 라떼 L',
    price: 7100,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F6%2FapuRIiggY8haT_0UxU7dUpAl2fJ0H2vjroYdojBhpYC8o1oihFyqxGRQiRBjKLfIE0mbr6vzvrqZ6b5XNmGsmMreVRP0wLA9jLzi2hivYPA%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm14',
    name: '생크림 아메리카노 (R)',
    price: 5200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F3%2F11%2F8wWIhaUtLijW6VqORG4kfnPqYYrNQisIad0HopEy1a5unvlRBHWAD4OQTZfpZXvgcu4iAntJMkB8GOxUbcO4cBR4gSyWcPwZ1UIUmZqxoa0%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm15',
    name: '디카페인 밀샷추 R',
    price: 6200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2F7x71g2aVa9AnYG7y4MujGygQjCFMWlLl2D3pG6Az5VRWUTHvbW8tcnTSL2RAOAJqSQQ5UXcFImmjwQ73wR_H7b0wYZvnmBVrwkhw2v-pKpk%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm16',
    name: '디카페인 밀샷추 L',
    price: 6800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2FxsEJGk6yHAmnBysu8n1gvwImcXeM3c_8LsyWSE8uJGupy8LiEGXeXlkRGefQJARPeMg86l4MYVrcPN73UyMQmAA6nECkGOTxvcFQXJOeD5Y%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm17',
    name: '디카페인 민트 밀샷추 R',
    price: 6200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2FdKeadTvV3HYYIarvhZesAwqp_cNHq1Ss-7-R8aY-DHFHi8ZmyWLqu0rwJZuIpGhwm8eA92KFOdiYaAvbe7HRov1sKAsnmjAwbgZkMJcUXUY%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm18',
    name: '디카페인 민트 밀샷추 L',
    price: 6800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2FdnUZ1ZeWCOXV--lcrKDGJWHfjg0jZnwv9FqzacraWw6luAihfUhke5Zw161yY_cCZoMdOWkJ0C6yCY_cbnwbT_Jm47h5q7CWcw0uXrGTkuo%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm19',
    name: '[MAX SIZE] 디카페인 레몬 아샷추',
    price: 6200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2FJ9ZEu6wgtG0_E4JpnHx3ESMTScC71Y2jNN8_laSjs96qsvfeb3_MtOzecDO-fpB8PKgHMsTA2HkeVmeZLvQHFRtlujmuVZbMDU5hOc9PS9Y%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm20',
    name: '자몽톡 망고 프라페 R',
    price: 6900,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2FVOhVF29P4im3cd3fe1vTo_bQWsu-GZmeW4Ex8XeaUgNW9UN5p4BA-aiN-km9V2sgEQJHoXbrIUxxWrFgRxovGDkQsKcXVyTJa-gZQuONuSo%3D.jpg',
    category: 'bingsoo'
  },
  {
    id: 'm21',
    name: '자몽톡 망고 프라페 L',
    price: 7500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2FOT296DBRGlQhQClWwLAzTz0JC7-iJXfgewSbPRkrROOwXO1OTfA8zImbheVHISRozvGz4js0LVfCjes7E3boD_X-q97WrsqEXBThVKnH3VM%3D.jpg',
    category: 'bingsoo'
  },
  {
    id: 'm22',
    name: '[MAX SIZE] 레몬 아이스티',
    price: 5000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F15%2FBKphrj111UrRJjtiL_wuuzT7ODvEq-tmGQqBpVFziKa7r2NUQzn8fzKOhEtDED1uIdY01gfFe_q-ZZO_bHrULc4ca4n6K4UQhdJDcAYwJbg%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm23',
    name: '[MAX SIZE] 피치 아이스티',
    price: 5000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2025%2F4%2F18%2F0n4wKlWa6UWmeYsiQgh53GMtrjW7t6x4vJOB8c_B10j89kjGhSOn7qtZZexitOVR8-50xNmI9KnUVy3oZJfVQI9WsrOAVRhflXPzQiYh1CY%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm24',
    name: '생 수박 주스 R',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F1%2FKGrF3cFAPxu-EEBlRKv_E1wSqiMG3HPWBGxJCkREIHsYRku8nm0PkkI79_nperCgTyyQ95K6f04CDgamsdPwilcaEB2L8U0kxYhfBFAoGU8%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm25',
    name: '자몽톡 허니 블랙티 R',
    price: 5800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2F74w4QrxgakYmKbRFux12PDsexxNZJ8L3qrgzV-jMYU8_Xrb411GwaKvmit7tdgQQBx5mgeneC6fvfbV7Qjce_UwBU4ksnh_9ugsBeeQrbEQ%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm26',
    name: '자몽톡 허니 블랙티 L',
    price: 6400,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2F0mSOVx2uLWk68Uwt4AMfg9EU-S2hjfEtja0k2kZE5Z_5QMvP2tqQcmLEz3gYy0QSkYSL79-ArCZJgmBMOXD_0gB-1tk5YQRP5LeMm2B2kzU%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm27',
    name: '아이스 말차 R',
    price: 4500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F1%2F3Cybu7ergbR6kUqicVmTfwGxccJaS0wAviVO1l6MOwlr4Wn4mS9xYkXt9dnfwB-ZAXN0bhqDJ8ME9V2yrnyo625aZ1oNQV3072-fCOgx5GQ%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm28',
    name: '아이스 말차 L',
    price: 5100,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F1%2FAFZuR9YZ4DEmHob61Qo1oL9w28QrYzRbkETf-l57H5OlVjsBJP_RRlV7MopOmp9pkiCdz6tfxO3nJv77icYWaTAmNIkDK-jAI5M6OLeDZG0%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm29',
    name: '말차(HOT) R',
    price: 4500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F1%2Ftituuyesc_E103VSug0Ls_ggwMkDs9dn9xOQSUB1jSNRfNPZmNrcOqz7dOAD6GMV7EiDwk6ZY4q3HwNekgfBJfUh1CoqLsw8ATIwnH6dH-w%3D.jpg',
    category: 'beverage'
  },
  {
    id: 'm30',
    name: '파티팩 말차 초코 크런치 아박',
    price: 46800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F24%2FeqKB0nmvOibJ9AP1e1UCoSY2tp5S1eJK6YxfKAUz_RGijnb-MoP4XUWlT9G-3TONfOB_viCCpVtL2ACHyAhKAwbHmVJBGxK8kXjzWnVkn2Y%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm31',
    name: '파티팩 초코 크런치 아박',
    price: 45000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F1%2FQ4yVbKj2d-F8jyyK__QmP4tiryKV0OEBASx8ITD6y-fdSChor7fJqX2nUe9jelK1F8n0jjTJ2bITWeuj7yHpE6P-cDqJn_hd-VIK5Ha_x9w%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm32',
    name: '파티팩 딸기 초코 크런치 아박',
    price: 45000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F1%2FwFGffES_7xxzfBxtfUjn0Vg6vP2UAGKeEC8awkwe6O9s4OaZccY9J_rrGVYxhsbVH_uf239-CklmW_oHVu9IqfRhKv8QfhCzWyTxjt7OsKI%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm33',
    name: '핑구 초코 퍼지 케이크',
    price: 38000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F30%2FMsFCen98cBCIqSPG8elmvKw-hibTYNymnwddQl453eTw3knsqfZvMN9M3yNiV71PIXJ_Uxcg3wVb8lVyCpxJU22A5vjw2_sbvJwitciLdfc%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm34',
    name: '파티팩 두아박',
    price: 52800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F1%2FyiUt3gRR3OObPIKu1J5VePo3UC6tB1187BWG2A1UWajBwUoOcdRuUy_CoGoYUH0MyENAnfQnKOyCESYBPrmW6dxuRefAY3wqOlhoRypoz8g%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm35',
    name: '[세트]샤인생',
    price: 40800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2FpRyqutZ_giY5twR_syxQgZxCnDSqSaVgYYTOKAVOZycQM7R4excEs5XVk8D4pTHJ_A6_XQbmlS1BRFoEHGzvBOV75wxFT9L1X06rv-YRPLw%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm36',
    name: '[세트]파티팩 말차 초코 크런치 아박',
    price: 48600,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F24%2FlCiQxX6QcWvPt6OUjxovqmdXK6Q7PyxmHh45r8Jaa3ie0zcaqF0awSpZ5XYGbBuDH9LjrJiI0-RoDFgVtjtLhaESdv-VI1BRo8kSyTJQNYE%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm37',
    name: '[세트] 파티팩 초코 크런치 아박',
    price: 46800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F1%2FJX-22T8-RCJNWvJu2jlqZfgVaU-pwtlts8UAMWE_dhkdvQ4rQDOpNYkpszuxX3yQps0zSpGoy53ArTj5a167K60mybyAowlhjwU02N6tKg4%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm38',
    name: '[세트] 파티팩 딸기 초코 크런치 아박',
    price: 46800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F1%2FwdBTZuxiW0qpRqC1Ko6Vxi7o1CI6Sj8Tfo0IsyKibP6LlLGp76XfGykDBqrpWaPIInrLfDhtTqThK16tkwl9GsuUpW14f1tedd-LDttcJZM%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm39',
    name: '[세트]망고생',
    price: 39800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F3%2F16%2F69kDVt_Ge6XZqe2WHFvS2gXxSCI5bPbykzUtMFVxpW2SPRpY0XZQyVd7-5TBzKBLelLVdJ8ggxSDRXez9MYpEOu53KYZ97LoYFJf_Z6qjoc%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm40',
    name: 'P.샤인생',
    price: 6800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F7%2F15%2F0V_YGYS9i9lxY6S_SVjqXO4cdniIcubFRXIniz2OD3yuwNkut5JBXo2xKKEmnDTKiG4uyfpktTHFvB2G0gKJADPiGQTaWbsOOqWjmstziHc%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm41',
    name: '핑구 초코 퍼지 케이크(쁘띠)',
    price: 9500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F30%2FpIUyGTRqbB-CDD3WBTbsIrA-0834qV1i729vYhcWWL7xRnC_9NwxSSpHDCTFU_TaqBGZwzo7hGYytJWzW8mvCNjZKkcWksbVqY4k4MiNj3U%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm42',
    name: 'P.망고생',
    price: 6800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F3%2F16%2FsjV-K-bDpCNrJy9MAqhoJctN5FXeItDyufyvroMMmBvUvNdtET0Me7jKO6YMNqJQY-6knMrrBzosK8rZH_NfCmi-x0z7yNhkLCCMjGLc7sc%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm43',
    name: 'P.금귤생',
    price: 6800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F4%2F1%2FYPWTLhqZU9SUVsVL631s7srTOtgVlUFTXyn0IyI6ebN9dJHTSJ47Aoa3Z8q5HRdRn3qpTCHVS-lOB_TGoObks2Gnu1zvnli40TTElUHhOvA%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm44',
    name: '떠먹는 두아박',
    price: 8800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F3%2F16%2FJi-RPppgRm057MnDIrAz8xvEL2ZKk4JDTprnCfXJz5xNm20IwGlx20q36qOHkuA_QKoPkFC7ElBq039cb7q9DT3d35vWVogIKDC11x4Xdls%3D.jpg',
    category: 'cake'
  },
  {
    id: 'm45',
    name: '구운 야채 고로케',
    price: 3200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F10%2Fu9P9wO0oCRXsdoUrRFGggTzZCC3QDbhTUTfIwdVWO2yqtj_QatTtWCU30iuMj_3LCi_qJsAWIkDTqjWLqEA-Us5yt1v1zk7-xEhqcdARPIQ%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm46',
    name: '구운 핫치킨 고로케',
    price: 3200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F6%2F10%2FYPns36-rcgKs8d76BjToALm9p3ZYdqClHs7lmv9I5W4xFAz3EIP71vnbdu0jb-YkTqVrtQtbDluOwjgLktZz0nKNqJAZFLc1uLO86w2MZkw%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm47',
    name: '버터 스콘',
    price: 3700,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F5%2F13%2FkRCgqp5CobvzXStSdso7x2o_imGgq10Vbqkb1LQZSb7EEun362DIa-C-FUYDsizGD1exLKpXXkY00mnp2nnDhvUVuvycBbQJ18u24sbo5nA%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm48',
    name: '초코칩 스콘',
    price: 3700,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F5%2F13%2FPbG4TC354Kb19Wodwwc7tHERda3EmlJXKixw3guYiOC_KLi2fSoFIGpyr-QWKmPqg-cz04hKjf1X0v93rp6DnCacqlyFmAno2hIjEAx8RWg%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm49',
    name: '블루베리잼 스콘',
    price: 3700,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F5%2F13%2FuQO0yqzpNTQEEUVs7TD9lnQYQZgCOI7rJhFoi1EZ4VkFoJOfRaI_IV1Eiy4Q5wWAhAT3EjeLUP6Rv52QHTr97apA6BZKbTQsoObSnKzkI4s%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm50',
    name: '투썸 브라우니',
    price: 5900,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F1%2F30%2F-hTTp0xy2WCCCV6CFOfY_RRW4O2m1O4ZqaZvQXfkH1epnDdyDF0xuWXJDwE3hpKs6gbOEby59MqvVoep118aCjnVUenLeKEk7HEG6Ou-QDo%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm51',
    name: '황치즈마카롱',
    price: 2400,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2025%2F7%2F23%2FsRlJqVaCA1Y0fbDWbUaVXPuNvHvRRREGo_pUnXHNEPgrTE3NFw-VaEeSuqxDGD9Z.jpg',
    category: 'dessert'
  },
  {
    id: 'm52',
    name: '청포도요거트마카롱',
    price: 2400,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F1%2F15%2FkBmeCdaHZkXzrJ0oZw2HW73jWDOtFYVY_f546_-pKty1a09p7AzB9HuNI1DdVSKbv9r0S5olV2oyObI6iQTgwSlDzmSh2pGkcfChljntqbg%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm53',
    name: '산딸기마카롱',
    price: 2400,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F28%2F1oC3WPNuJXcpE8huQdh2US7VtZUl3pFVQxZXOxTYfeTrucHCtL0IaAwRWfoSMOQq.jpg',
    category: 'dessert'
  },
  {
    id: 'm54',
    name: '블루베리마카롱',
    price: 2400,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2021%2F1%2F20%2FfU2ex-KGgXuNCFCGrITxnnORyZNTa7sB_rnf5qn8UErvDSAPC5qTb9R4Ea7VgkyD.jpg',
    category: 'dessert'
  },
  {
    id: 'm55',
    name: '아몬드 크랜베리 쿠키',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2025%2F7%2F8%2FeHeFoRhsqsXJqkn4OjyTdekPcBajShQCVRwNoUJ5xFlMj7Vej-RLCsgltQzOu_t5tRY6uwpSSEMzT4xiS3KnL1izbXKs_JlQELDaWCfk3nA%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm56',
    name: '글루텐 프리 아몬드 코코넛 튀일',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F8%2F16%2FG5xZL5nvUzeXxY0jR5V3AyylanhQHsYPZireVT37GI5gHYcabRunO2DPbCaICs4c3YNvR_YSrT9ZCXfjF7tC__SBumauotRoRAWmO3qBKlE%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm57',
    name: '초콜릿 피칸 사블레',
    price: 6500,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F8%2F16%2FEvGj_m61P-jF_UAcz9fOESpdYDc1Pa4dJTLe7xH_twY191nvc1i4EYX9UV9Hrm1I9l6338EVmHi6HrvyLpF7PPmOiefdxiJws4pFb_UdeXc%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm58',
    name: '촉촉한 우리 찐밤',
    price: 3200,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2023%2F10%2F26%2FmwOeWxrvM3y5FFuQUp1-jVQHKGRrfg_9auxCcVnN4dNjqK3p4y2vfEjvlyKuQB5jmKEb4u7hoUsAJM60lK36zVQ2XUrN05AsjaX5GKDfRIw%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm59',
    name: '그릭요거트그래놀라바',
    price: 1800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2026%2F1%2F15%2FztvTlQpIDWC_6Zr9Eif_VtQxiuQhhX9lgWK_Wo_pNNGE_2lWL4Qy2tOMmEls8hUbVkvCPpI4WMhUKycwjn2jwzWv1gH-SQhJD9qk4XtkMAQ%3D.jpg',
    category: 'dessert'
  },
  {
    id: 'm60',
    name: '투썸원두 블랙그라운드(200g)',
    price: 17000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F28%2FnIBMJ9BLIJtDHR4DPtnt0x_JQHmPcg8LtjBCSXPphvbBXi2x7Kft15P30iu6mB4e.jpg',
    category: 'coffee_beans'
  },
  {
    id: 'm61',
    name: '투썸원두 아로마노트(200g)',
    price: 18000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F27%2F6GTt98bqyUKXwYHg3cZOdeFFN_UmelOmVg16jGNQjhsXPJNlKfO3MrpogDpsN_eJ.jpg',
    category: 'coffee_beans'
  },
  {
    id: 'm62',
    name: '투썸원두 디카페인(200g)',
    price: 18000,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F28%2F-Rlw2TYJGXROHaFavcaFYV_KzrW8j5dYUSVtHlbf3iJibO13q-cWJ3ayiYy1ZR29.jpg',
    category: 'coffee_beans'
  },
  {
    id: 'm63',
    name: '투썸에이리스트 스틱커피',
    price: 4800,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F28%2FqqzT6JPAsbcZ-e6kZE1aX7dzf5oVQlZDQwe-Dhpi97WG9ruLd7DMRL0mzJmwJ8R4.jpg',
    category: 'coffee_beans'
  },
  {
    id: 'm64',
    name: '투썸에이리스트 스틱커피(디카페인)',
    price: 5300,
    imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=http%3A%2F%2Fimagefarm.baemin.com%2Fsmartmenuimage%2Fupload%2Fimage%2F2024%2F9%2F28%2FSY_ojCGcBWymK1dViUHgZ4UIJ_1XE9ekPbb8v7f9ddQo95Pxrynp084eJmQGfUSh.jpg',
    category: 'coffee_beans'
  }
];

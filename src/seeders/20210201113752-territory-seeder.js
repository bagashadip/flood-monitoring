'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Seeding province
    await queryInterface.bulkInsert('provinces', [{
      id: '31',
      name: 'DKI JAKARTA',
    }]);

    // Seeding city
    await queryInterface.bulkInsert('cities', [
      {
        id: '3101',
        province_id: '31',
        name: 'KABUPATEN KEPULAUAN SERIBU',
      },
      {
        id: '3171',
        province_id: '31',
        name: 'KOTA JAKARTA PUSAT',
      },
      {
        id: '3172',
        province_id: '31',
        name: 'KOTA JAKARTA UTARA',
      },
      {
        id: '3173',
        province_id: '31',
        name: 'KOTA JAKARTA BARAT',
      },
      {
        id: '3174',
        province_id: '31',
        name: 'KOTA JAKARTA SELATAN',
      },
      {
        id: '3175',
        province_id: '31',
        name: 'KOTA JAKARTA TIMUR',
      }
    ]);

    // Seeding district
    await queryInterface.bulkInsert('districts', [
      {
        id: '317206',
        city_id: '3172',
        name: 'Kelapa Gading'
      },
      {
        id: '317201',
        city_id: '3172',
        name: 'Penjaringan'
      },
      {
        id: '317202',
        city_id: '3172',
        name: 'Tanjung Priok'
      },
      {
        id: '317203',
        city_id: '3172',
        name: 'Koja'
      },
      {
        id: '317204',
        city_id: '3172',
        name: 'Cilincing'
      },
      {
        id: '317205',
        city_id: '3172',
        name: 'Pademangan '
      },
      {
        id: '317301',
        city_id: '3173',
        name: 'Cengkareng'
      },
      {
        id: '317302',
        city_id: '3173',
        name: 'Grogol Petamburan'
      },
      {
        id: '317304',
        city_id: '3173',
        name: 'Tambora'
      },
      {
        id: '317303',
        city_id: '3173',
        name: 'Taman Sari'
      },
      {
        id: '317306',
        city_id: '3173',
        name: 'Kalideres'
      },
      {
        id: '317307',
        city_id: '3173',
        name: 'Palmerah'
      },
      {
        id: '317305',
        city_id: '3173',
        name: 'Kebon Jeruk'
      },
      {
        id: '317308',
        city_id: '3173',
        name: 'Kembangan'
      },
      {
        id: '317101',
        city_id: '3171',
        name: 'Gambir'
      },
      {
        id: '317102',
        city_id: '3171',
        name: 'Sawah Besar'
      },
      {
        id: '317103',
        city_id: '3171',
        name: 'Kemayoran'
      },
      {
        id: '317104',
        city_id: '3171',
        name: 'Senen'
      },
      {
        id: '317105',
        city_id: '3171',
        name: 'Cempaka Putih'
      },
      {
        id: '317106',
        city_id: '3171',
        name: 'Menteng'
      },
      {
        id: '317107',
        city_id: '3171',
        name: 'Tanah Abang'
      },
      {
        id: '317108',
        city_id: '3171',
        name: 'Johar Baru'
      },
      {
        id: '317401',
        city_id: '3174',
        name: 'Tebet'
      },
      {
        id: '317408',
        city_id: '3174',
        name: 'Pancoran'
      },
      {
        id: '317403',
        city_id: '3174',
        name: 'Mampang Prapatan'
      },
      {
        id: '317405',
        city_id: '3174',
        name: 'Kebayoran Lama'
      },
      {
        id: '317407',
        city_id: '3174',
        name: 'Kebayoran Baru'
      },
      {
        id: '317410',
        city_id: '3174',
        name: 'Pesanggrahan'
      },
      {
        id: '317406',
        city_id: '3174',
        name: 'Cilandak'
      },
      {
        id: '317404',
        city_id: '3174',
        name: 'Pasar Minggu'
      },
      {
        id: '317409',
        city_id: '3174',
        name: 'Jagakarsa'
      },
      {
        id: '317501',
        city_id: '3175',
        name: 'Matraman'
      },
      {
        id: '317503',
        city_id: '3175',
        name: 'Jatinegara'
      },
      {
        id: '317504',
        city_id: '3175',
        name: 'Kramatjati'
      },
      {
        id: '317506',
        city_id: '3175',
        name: 'Cakung'
      },
      {
        id: '317502',
        city_id: '3175',
        name: 'Pulogadung'
      },
      {
        id: '317505',
        city_id: '3175',
        name: 'Pasar Rebo'
      },
      {
        id: '317507',
        city_id: '3175',
        name: 'Duren Sawit'
      },
      {
        id: '317508',
        city_id: '3175',
        name: 'Makasar'
      },
      {
        id: '317509',
        city_id: '3175',
        name: 'Ciracas'
      },
      {
        id: '317510',
        city_id: '3175',
        name: 'Cipayung'
      },
      {
        id: '317402',
        city_id: '3174',
        name: 'Setiabudi'
      },
      {
        id: '310101',
        city_id: '3101',
        name: 'Kepulauan Seribu Utara'
      },
      {
        id: '310102',
        city_id: '3101',
        name: 'Kepulauan Seribu Selatan'
      }
    ]);

    // Seeding village
    await queryInterface.bulkInsert('villages', [
      {
        id: '3172061001',
        district_id: '317206',
        name: 'Kelapa Gading Timur'
      },
      {
        id: '3172061002',
        district_id: '317206',
        name: 'Pegangsaan Dua'
      },
      {
        id: '3172061003',
        district_id: '317206',
        name: 'Kelapa Gading Barat'
      },
      {
        id: '3172011001',
        district_id: '317201',
        name: 'Penjaringan'
      },
      {
        id: '3172011004',
        district_id: '317201',
        name: 'Pejagalan'
      },
      {
        id: '3172011002',
        district_id: '317201',
        name: 'Kamal Muara'
      },
      {
        id: '3172011003',
        district_id: '317201',
        name: 'Kapuk Muara'
      },
      {
        id: '3172011005',
        district_id: '317201',
        name: 'Pluit'
      },
      {
        id: '3172021001',
        district_id: '317202',
        name: 'Tanjung Priok'
      },
      {
        id: '3172021004',
        district_id: '317202',
        name: 'Sungai Bambu'
      },
      {
        id: '3172021005',
        district_id: '317202',
        name: 'Kebon Bawang '
      },
      {
        id: '3172021007',
        district_id: '317202',
        name: 'Warakas'
      },
      {
        id: '3172021002',
        district_id: '317202',
        name: 'Sunter Jaya '
      },
      {
        id: '3172021006',
        district_id: '317202',
        name: 'Sunter Agung'
      },
      {
        id: '3172021003',
        district_id: '317202',
        name: 'Papanggo'
      },
      {
        id: '3172031006',
        district_id: '317203',
        name: 'Rawabadak Selatan'
      },
      {
        id: '3172031001',
        district_id: '317203',
        name: 'Koja'
      },
      {
        id: '3172031004',
        district_id: '317203',
        name: 'Rawabadak Utara'
      },
      {
        id: '3172031003',
        district_id: '317203',
        name: 'Lagoa'
      },
      {
        id: '3172031002',
        district_id: '317203',
        name: 'Tugu Utara'
      },
      {
        id: '3172041001',
        district_id: '317204',
        name: 'Cilincing'
      },
      {
        id: '3172041004',
        district_id: '317204',
        name: 'Kalibaru'
      },
      {
        id: '3172041007',
        district_id: '317204',
        name: 'Semper Barat'
      },
      {
        id: '3172041005',
        district_id: '317204',
        name: 'Semper Timur'
      },
      {
        id: '3172041003',
        district_id: '317204',
        name: 'Marunda '
      },
      {
        id: '3172041006',
        district_id: '317204',
        name: 'Rorotan'
      },
      {
        id: '3172041002',
        district_id: '317204',
        name: 'Sukapura'
      },
      {
        id: '3172051003',
        district_id: '317205',
        name: 'Ancol'
      },
      {
        id: '3172051001',
        district_id: '317205',
        name: 'Pademangan Timur'
      },
      {
        id: '3172051002',
        district_id: '317205',
        name: 'Pademangan Barat'
      },
      {
        id: '3173011001',
        district_id: '317301',
        name: 'Cengkareng Barat'
      },
      {
        id: '3173011006',
        district_id: '317301',
        name: 'Cengkareng Timur'
      },
      {
        id: '3173011005',
        district_id: '317301',
        name: 'Kapuk'
      },
      {
        id: '3173011002',
        district_id: '317301',
        name: 'Duri Kosambi'
      },
      {
        id: '3173011003',
        district_id: '317301',
        name: 'Rawa Buaya'
      },
      {
        id: '3173011004',
        district_id: '317301',
        name: 'Kedaung Kali Angke'
      },
      {
        id: '3173021001',
        district_id: '317302',
        name: 'Grogol'
      },
      {
        id: '3173021006',
        district_id: '317302',
        name: 'Jelambar Baru'
      },
      {
        id: '3173021005',
        district_id: '317302',
        name: 'Tanjung Duren Selatan'
      },
      {
        id: '3173021002',
        district_id: '317302',
        name: 'Tanjung Duren Utara'
      },
      {
        id: '3173021003',
        district_id: '317302',
        name: 'Tomang'
      },
      {
        id: '3173021004',
        district_id: '317302',
        name: 'Jelambar'
      },
      {
        id: '3173021007',
        district_id: '317302',
        name: 'Wijaya Kusuma'
      },
      {
        id: '3173041002',
        district_id: '317304',
        name: 'Kalianyar'
      },
      {
        id: '3173041001',
        district_id: '317304',
        name: 'Tambora'
      },
      {
        id: '3173041004',
        district_id: '317304',
        name: 'Tanah Sereal'
      },
      {
        id: '3173041005',
        district_id: '317304',
        name: 'Krendang'
      },
      {
        id: '3173041006',
        district_id: '317304',
        name: 'Jembatan Besi'
      },
      {
        id: '3173041007',
        district_id: '317304',
        name: 'Angke'
      },
      {
        id: '3173041008',
        district_id: '317304',
        name: 'Jembatan Lima'
      },
      {
        id: '3173041011',
        district_id: '317304',
        name: 'Duri Selatan'
      },
      {
        id: '3173041009',
        district_id: '317304',
        name: 'Pekojan'
      },
      {
        id: '3173041003',
        district_id: '317304',
        name: 'Duri Utara'
      },
      {
        id: '3173041010',
        district_id: '317304',
        name: 'Roa Malaka'
      },
      {
        id: '3173031001',
        district_id: '317303',
        name: 'Taman Sari'
      },
      {
        id: '3173031007',
        district_id: '317303',
        name: 'Glodok'
      },
      {
        id: '3173031005',
        district_id: '317303',
        name: 'Mangga Besar'
      },
      {
        id: '3173031008',
        district_id: '317303',
        name: 'Pinangsia'
      },
      {
        id: '3173031002',
        district_id: '317303',
        name: 'Krukut'
      },
      {
        id: '3173031004',
        district_id: '317303',
        name: 'Tangki'
      },
      {
        id: '3173031006',
        district_id: '317303',
        name: 'Keagungan'
      },
      {
        id: '3173031003',
        district_id: '317303',
        name: 'Maphar'
      },
      {
        id: '3173061002',
        district_id: '317306',
        name: 'Semanan'
      },
      {
        id: '3173061001',
        district_id: '317306',
        name: 'Kalideres'
      },
      {
        id: '3173061005',
        district_id: '317306',
        name: 'Pegadungan'
      },
      {
        id: '3173061004',
        district_id: '317306',
        name: 'Kamal'
      },
      {
        id: '3173061003',
        district_id: '317306',
        name: 'Tegal Alur'
      },
      {
        id: '3173071006',
        district_id: '317307',
        name: 'Kota Bambu Selatan'
      },
      {
        id: '3173071001',
        district_id: '317307',
        name: 'Palmerah'
      },
      {
        id: '3173071004',
        district_id: '317307',
        name: 'Jatipulo'
      },
      {
        id: '3173071003',
        district_id: '317307',
        name: 'Kota Bambu Utara'
      },
      {
        id: '3173071002',
        district_id: '317307',
        name: 'Slipi'
      },
      {
        id: '3174091001',
        district_id: '317409',
        name: 'Jagakarsa'
      },
      {
        id: '3174091003',
        district_id: '317409',
        name: 'Ciganjur'
      },
      {
        id: '3175011004',
        district_id: '317501',
        name: 'Palmeriam'
      },
      {
        id: '3173071005',
        district_id: '317307',
        name: 'Kemanggisan'
      },
      {
        id: '3173051002',
        district_id: '317305',
        name: 'Sukabumi Utara'
      },
      {
        id: '3173051006',
        district_id: '317305',
        name: 'Kedoya Utara'
      },
      {
        id: '3173051007',
        district_id: '317305',
        name: 'Kedoya Selatan'
      },
      {
        id: '3173051005',
        district_id: '317305',
        name: 'Duri Kepa'
      },
      {
        id: '3171061002',
        district_id: '317106',
        name: 'Pegangsaan'
      },
      {
        id: '3173051001',
        district_id: '317305',
        name: 'Kebon Jeruk'
      },
      {
        id: '3173051003',
        district_id: '317305',
        name: 'Sukabumi Selatan'
      },
      {
        id: '3173051004',
        district_id: '317305',
        name: 'Kelapa Dua'
      },
      {
        id: '3173081006',
        district_id: '317308',
        name: 'Kembangan Selatan'
      },
      {
        id: '3173081002',
        district_id: '317308',
        name: 'Meruya Utara'
      },
      {
        id: '3173081003',
        district_id: '317308',
        name: 'Meruya Selatan'
      },
      {
        id: '3173081004',
        district_id: '317308',
        name: 'Srengseng'
      },
      {
        id: '3173081005',
        district_id: '317308',
        name: 'Joglo'
      },
      {
        id: '3173081001',
        district_id: '317308',
        name: 'Kembangan Utara'
      },
      {
        id: '3171011002',
        district_id: '317101',
        name: 'Cideng'
      },
      {
        id: '3171011003',
        district_id: '317101',
        name: 'Petojo Utara'
      },
      {
        id: '3171011005',
        district_id: '317101',
        name: 'Kebon Kelapa'
      },
      {
        id: '3171011001',
        district_id: '317101',
        name: 'Gambir'
      },
      {
        id: '3171011004',
        district_id: '317101',
        name: 'Petojo Selatan'
      },
      {
        id: '3171011006',
        district_id: '317101',
        name: 'Duri Pulo'
      },
      {
        id: '3171021005',
        district_id: '317102',
        name: 'Mangga Dua Selatan'
      },
      {
        id: '3171021002',
        district_id: '317102',
        name: 'Karang Anyar'
      },
      {
        id: '3171021001',
        district_id: '317102',
        name: 'Pasar Baru'
      },
      {
        id: '3171021004',
        district_id: '317102',
        name: 'Gunung Sahari Utara'
      },
      {
        id: '3171021003',
        district_id: '317102',
        name: 'Kartini'
      },
      {
        id: '3171031005',
        district_id: '317103',
        name: 'Gunung Sahari Selatan'
      },
      {
        id: '3171031002',
        district_id: '317103',
        name: 'Kebon Kosong'
      },
      {
        id: '3171031001',
        district_id: '317103',
        name: 'Kemayoran'
      },
      {
        id: '3171031004',
        district_id: '317103',
        name: 'Serdang'
      },
      {
        id: '3171031003',
        district_id: '317103',
        name: 'Harapan Mulia'
      },
      {
        id: '3171031008',
        district_id: '317103',
        name: 'Utan Panjang'
      },
      {
        id: '3171031006',
        district_id: '317103',
        name: 'Cempaka Baru'
      },
      {
        id: '3171031007',
        district_id: '317103',
        name: 'Sumur Batu'
      },
      {
        id: '3171041001',
        district_id: '317104',
        name: 'Senen'
      },
      {
        id: '3171041005',
        district_id: '317104',
        name: 'Kwitang'
      },
      {
        id: '3171041002',
        district_id: '317104',
        name: 'Kenari'
      },
      {
        id: '3171041003',
        district_id: '317104',
        name: 'Paseban'
      },
      {
        id: '3171041006',
        district_id: '317104',
        name: 'Bungur'
      },
      {
        id: '3171041004',
        district_id: '317104',
        name: ' Kramat'
      },
      {
        id: '3171051002',
        district_id: '317105',
        name: 'Cempaka Putih Barat'
      },
      {
        id: '3171051001',
        district_id: '317105',
        name: 'Cempaka Putih Timur'
      },
      {
        id: '3171051003',
        district_id: '317105',
        name: 'Rawasari'
      },
      {
        id: '3171061005',
        district_id: '317106',
        name: 'Kebon Sirih'
      },
      {
        id: '3171061004',
        district_id: '317106',
        name: 'Gondangdia'
      },
      {
        id: '3171061001',
        district_id: '317106',
        name: 'Menteng'
      },
      {
        id: '3171061003',
        district_id: '317106',
        name: 'Cikini'
      },
      {
        id: '3171071007',
        district_id: '317107',
        name: 'Kampung Bali'
      },
      {
        id: '3171071006',
        district_id: '317107',
        name: 'Kebon Kacang'
      },
      {
        id: '3171071005',
        district_id: '317107',
        name: 'Kebon Melati'
      },
      {
        id: '3171071003',
        district_id: '317107',
        name: 'Karet Tengsin'
      },
      {
        id: '3171071002',
        district_id: '317107',
        name: 'Bendungan Hilir'
      },
      {
        id: '3171071004',
        district_id: '317107',
        name: 'Petamburan'
      },
      {
        id: '3171071001',
        district_id: '317107',
        name: 'Gelora'
      },
      {
        id: '3171081001',
        district_id: '317108',
        name: 'Johar Baru'
      },
      {
        id: '3171081003',
        district_id: '317108',
        name: 'Galur'
      },
      {
        id: '3171081004',
        district_id: '317108',
        name: 'Tanah Tinggi'
      },
      {
        id: '3171081002',
        district_id: '317108',
        name: 'Kampung Rawa'
      },
      {
        id: '3174021007',
        district_id: '317402',
        name: 'Guntur'
      },
      {
        id: '3174021001',
        district_id: '317402',
        name: 'Setiabudi'
      },
      {
        id: '3174021005',
        district_id: '317402',
        name: 'Menteng Atas'
      },
      {
        id: '3174021003',
        district_id: '317402',
        name: 'Karet Kuningan'
      },
      {
        id: '3174021006',
        district_id: '317402',
        name: 'Pasar Manggis'
      },
      {
        id: '3174021008',
        district_id: '317402',
        name: 'Kuningan Timur'
      },
      {
        id: '3174021004',
        district_id: '317402',
        name: 'Karet'
      },
      {
        id: '3174021002',
        district_id: '317402',
        name: 'Karet Semanggi'
      },
      {
        id: '3174011007',
        district_id: '317401',
        name: 'Manggarai'
      },
      {
        id: '3174011004',
        district_id: '317401',
        name: 'Kebon Baru'
      },
      {
        id: '3174011003',
        district_id: '317401',
        name: 'Menteng Dalam'
      },
      {
        id: '3174011002',
        district_id: '317401',
        name: 'Tebet Barat'
      },
      {
        id: '3174011006',
        district_id: '317401',
        name: 'Manggarai Selatan'
      },
      {
        id: '3174011001',
        district_id: '317401',
        name: 'Tebet Timur'
      },
      {
        id: '3174011005',
        district_id: '317401',
        name: 'Bukit Duri'
      },
      {
        id: '3174081003',
        district_id: '317408',
        name: 'Rawajati'
      },
      {
        id: '3174081001',
        district_id: '317408',
        name: 'Pancoran'
      },
      {
        id: '3174081006',
        district_id: '317408',
        name: 'Cikoko'
      },
      {
        id: '3174081004',
        district_id: '317408',
        name: 'Duren Tiga'
      },
      {
        id: '3174081005',
        district_id: '317408',
        name: 'Pengadegan'
      },
      {
        id: '3174081002',
        district_id: '317408',
        name: 'Kalibata'
      },
      {
        id: '3174031002',
        district_id: '317403',
        name: 'Bangka'
      },
      {
        id: '3174031001',
        district_id: '317403',
        name: 'Mampang Prapatan'
      },
      {
        id: '3174031003',
        district_id: '317403',
        name: 'Pela Mampang'
      },
      {
        id: '3174031005',
        district_id: '317403',
        name: 'Kuningan Barat'
      },
      {
        id: '3174031004',
        district_id: '317403',
        name: 'Tegal Parang'
      },
      {
        id: '3174051002',
        district_id: '317405',
        name: 'Pondok Pinang'
      },
      {
        id: '3174051004',
        district_id: '317405',
        name: 'Grogol Utara'
      },
      {
        id: '3174051005',
        district_id: '317405',
        name: 'Grogol Selatan'
      },
      {
        id: '3174051003',
        district_id: '317405',
        name: 'Cipulir'
      },
      {
        id: '3174071006',
        district_id: '317407',
        name: 'Senayan'
      },
      {
        id: '3174071005',
        district_id: '317407',
        name: 'Rawa Barat'
      },
      {
        id: '3174071001',
        district_id: '317407',
        name: 'Melawai'
      },
      {
        id: '3174071010',
        district_id: '317407',
        name: 'Cipete Utara'
      },
      {
        id: '3174071009',
        district_id: '317407',
        name: 'Gandaria Utara'
      },
      {
        id: '3174071008',
        district_id: '317407',
        name: 'Petogogan'
      },
      {
        id: '3174071002',
        district_id: '317407',
        name: 'Gunung'
      },
      {
        id: '3174071007',
        district_id: '317407',
        name: 'Pulo'
      },
      {
        id: '3174071004',
        district_id: '317407',
        name: 'Selong'
      },
      {
        id: '3174071003',
        district_id: '317407',
        name: 'Kramat Pela'
      },
      {
        id: '3174101001',
        district_id: '317410',
        name: 'Pesanggrahan'
      },
      {
        id: '3174101002',
        district_id: '317410',
        name: 'Bintaro'
      },
      {
        id: '3174101005',
        district_id: '317410',
        name: 'Ulujami'
      },
      {
        id: '3174101003',
        district_id: '317410',
        name: 'Petukangan Utara'
      },
      {
        id: '3174101004',
        district_id: '317410',
        name: 'Petukangan Selatan'
      },
      {
        id: '3174061001',
        district_id: '317406',
        name: 'Cilandak Barat'
      },
      {
        id: '3174061003',
        district_id: '317406',
        name: 'Pondok Labu'
      },
      {
        id: '3174061002',
        district_id: '317406',
        name: 'Lebak Bulus'
      },
      {
        id: '3174061004',
        district_id: '317406',
        name: 'Gandaria Selatan'
      },
      {
        id: '3174061005',
        district_id: '317406',
        name: 'Cipete Selatan'
      },
      {
        id: '3174041005',
        district_id: '317404',
        name: 'Pejaten Timur'
      },
      {
        id: '3174041001',
        district_id: '317404',
        name: 'Pasar Minggu'
      },
      {
        id: '3174041002',
        district_id: '317404',
        name: 'Jatipadang'
      },
      {
        id: '3174041004',
        district_id: '317404',
        name: 'Ragunan'
      },
      {
        id: '3174041003',
        district_id: '317404',
        name: 'Cilandak Timur'
      },
      {
        id: '3174041007',
        district_id: '317404',
        name: 'Kebagusan '
      },
      {
        id: '3174041006',
        district_id: '317404',
        name: 'Pejaten Barat'
      },
      {
        id: '3174091006',
        district_id: '317409',
        name: 'Cipedak'
      },
      {
        id: '3174091004',
        district_id: '317409',
        name: 'Lenteng Agung'
      },
      {
        id: '3174091005',
        district_id: '317409',
        name: 'Tanjung Barat'
      },
      {
        id: '3174091002',
        district_id: '317409',
        name: 'Srengseng Sawah'
      },
      {
        id: '3175011003',
        district_id: '317501',
        name: 'Kayu Manis'
      },
      {
        id: '3175011001',
        district_id: '317501',
        name: 'Pisangan Baru'
      },
      {
        id: '3175011002',
        district_id: '317501',
        name: 'Utan Kayu Utara'
      },
      {
        id: '3175011005',
        district_id: '317501',
        name: 'Kebon Manggis'
      },
      {
        id: '3175011006',
        district_id: '317501',
        name: 'Utan Kayu Selatan'
      },
      {
        id: '3175031004',
        district_id: '317503',
        name: 'Rawabunga'
      },
      {
        id: '3175031005',
        district_id: '317503',
        name: 'Cip. Cempedak'
      },
      {
        id: '3175031008',
        district_id: '317503',
        name: 'Cip. Besar Utara'
      },
      {
        id: '3175031002',
        district_id: '317503',
        name: 'Bidaracina'
      },
      {
        id: '3175031001',
        district_id: '317503',
        name: 'Kampung Melayu'
      },
      {
        id: '3175031006',
        district_id: '317503',
        name: 'Cipinang Muara'
      },
      {
        id: '3175031003',
        district_id: '317503',
        name: 'Balimester'
      },
      {
        id: '3175031007',
        district_id: '317503',
        name: 'Cip. Besar Selatan'
      },
      {
        id: '3175041007',
        district_id: '317504',
        name: 'Cawang'
      },
      {
        id: '3175041006',
        district_id: '317504',
        name: 'Cililitan '
      },
      {
        id: '3175041001',
        district_id: '317504',
        name: 'Kramatjati'
      },
      {
        id: '3175041004',
        district_id: '317504',
        name: 'Batu Ampar'
      },
      {
        id: '3175041005',
        district_id: '317504',
        name: 'Balekambang'
      },
      {
        id: '3175041002',
        district_id: '317504',
        name: 'Tengah '
      },
      {
        id: '3175041003',
        district_id: '317504',
        name: 'Dukuh'
      },
      {
        id: '3175061001',
        district_id: '317506',
        name: 'Jatinegara'
      },
      {
        id: '3175061002',
        district_id: '317506',
        name: 'Rawaterate'
      },
      {
        id: '3175061003',
        district_id: '317506',
        name: 'Penggilingan'
      },
      {
        id: '3175061007',
        district_id: '317506',
        name: 'Cakung Barat'
      },
      {
        id: '3175061004',
        district_id: '317506',
        name: 'Cakung Timur'
      },
      {
        id: '3175061006',
        district_id: '317506',
        name: 'Ujung Menteng'
      },
      {
        id: '3175061005',
        district_id: '317506',
        name: 'Pulogebang'
      },
      {
        id: '3175021001',
        district_id: '317502',
        name: 'Pulogadung'
      },
      {
        id: '3175021002',
        district_id: '317502',
        name: 'Pisangan Timur'
      },
      {
        id: '3175021003',
        district_id: '317502',
        name: 'Cipinang '
      },
      {
        id: '3175021006',
        district_id: '317502',
        name: 'Kayu Putih'
      },
      {
        id: '3175021004',
        district_id: '317502',
        name: 'Jatinegara Kaum'
      },
      {
        id: '3175021007',
        district_id: '317502',
        name: 'Jati'
      },
      {
        id: '3175021005',
        district_id: '317502',
        name: 'Rawamangun'
      },
      {
        id: '3175051001',
        district_id: '317505',
        name: 'Gedong'
      },
      {
        id: '3175051003',
        district_id: '317505',
        name: 'Cijantung'
      },
      {
        id: '3175051002',
        district_id: '317505',
        name: 'Baru '
      },
      {
        id: '3175051004',
        district_id: '317505',
        name: 'Kalisari'
      },
      {
        id: '3175051005',
        district_id: '317505',
        name: 'Pekayon'
      },
      {
        id: '3175071003',
        district_id: '317507',
        name: 'Klender'
      },
      {
        id: '3175071002',
        district_id: '317507',
        name: 'Pondok Bambu'
      },
      {
        id: '3175071001',
        district_id: '317507',
        name: 'Duren Sawit'
      },
      {
        id: '3175071005',
        district_id: '317507',
        name: 'Malaka Sari'
      },
      {
        id: '3175071006',
        district_id: '317507',
        name: 'Malaka Jaya'
      },
      {
        id: '3175071007',
        district_id: '317507',
        name: 'Pondok Kopi '
      },
      {
        id: '3175071004',
        district_id: '317507',
        name: 'Pondok Kelapa'
      },
      {
        id: '3175081005',
        district_id: '317508',
        name: 'Cipinang Melayu'
      },
      {
        id: '3175081004',
        district_id: '317508',
        name: 'Halim PK'
      },
      {
        id: '3175081003',
        district_id: '317508',
        name: 'Kebon Pala'
      },
      {
        id: '3175081001',
        district_id: '317508',
        name: 'Makasar'
      },
      {
        id: '3175081002',
        district_id: '317508',
        name: 'Pinang Ranti'
      },
      {
        id: '3175091004',
        district_id: '317509',
        name: 'Susukan '
      },
      {
        id: '3175091005',
        district_id: '317509',
        name: 'Rambutan'
      },
      {
        id: '3175091003',
        district_id: '317509',
        name: 'Kelapa Dua Wetan'
      },
      {
        id: '3175091001',
        district_id: '317509',
        name: 'Ciracas'
      },
      {
        id: '3175091002',
        district_id: '317509',
        name: 'Cibubur'
      },
      {
        id: '3175101007',
        district_id: '317510',
        name: 'Lubang Buaya'
      },
      {
        id: '3175101006',
        district_id: '317510',
        name: 'Bambu Apus'
      },
      {
        id: '3175101005',
        district_id: '317510',
        name: 'Setu'
      },
      {
        id: '3175101001',
        district_id: '317510',
        name: 'Cipayung'
      },
      {
        id: '3175101002',
        district_id: '317510',
        name: 'Cilangkap'
      },
      {
        id: '3175101004',
        district_id: '317510',
        name: 'Munjul'
      },
      {
        id: '3175101003',
        district_id: '317510',
        name: 'Pondok Ranggon'
      },
      {
        id: '3175101008',
        district_id: '317510',
        name: 'Ceger'
      },
      {
        id: '3101011003',
        district_id: '310101',
        name: 'Pulau Harapan'
      },
      {
        id: '3101011002',
        district_id: '310101',
        name: 'Pulau Kelapa'
      },
      {
        id: '3101011001',
        district_id: '310101',
        name: 'Pulau Panggang'
      },
      {
        id: '3101021002',
        district_id: '310102',
        name: 'Pulau Tidung'
      },
      {
        id: '3101021003',
        district_id: '310102',
        name: 'Pulau Pari'
      },
      {
        id: '3101021001',
        district_id: '310102',
        name: 'Pulau Untung Jawa'
      },
      {
        id: '3174051001',
        district_id: '317405',
        name: 'Kebayoran Lama Utara'
      },
      {
        id: '3174051006',
        district_id: '317405',
        name: 'Kebayoran Lama Selatan'
      },
      {
        id: '3172031005',
        district_id: '317203',
        name: 'Tugu Selatan'
      }
    ]);
  },

  // down: (queryInterface, Sequelize) => {},
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('villages', null, {});
    await queryInterface.bulkDelete('districts', null, {});
    await queryInterface.bulkDelete('cities', null, {});
    await queryInterface.bulkDelete('provinces', null, {});
  }
};

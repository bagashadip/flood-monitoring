"use strict";
const moment = require("moment");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const date = moment().format("YYYY-MM-DD HH:mm:ss");

    // Seeding User
    await queryInterface.bulkInsert("users", [
      {
        id: 'edcf7ce3-f5f4-4b97-8ec9-c7bc2e5d4d03',
        name: 'Kelapa Gading Timur',
        email: '3172061001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a2180ae5-0931-4d83-ab60-c5c28c3c3f7b',
        name: 'Pegangsaan Dua',
        email: '3172061002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b45fdcf0-a665-4378-a48e-0d42f46e0c86',
        name: 'Kelapa Gading Barat',
        email: '3172061003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'efc4cf5c-d350-4b59-add6-53f1ceb86655',
        name: 'Penjaringan',
        email: '3172011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '54af144e-e240-4c65-b3b2-8939d2beb351',
        name: 'Pejagalan',
        email: '3172011004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0dd1bec7-81c4-4d95-93e5-66bb01145c38',
        name: 'Kamal Muara',
        email: '3172011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8b16a992-1295-4ae2-96f9-d6bf8c7f034a',
        name: 'Kapuk Muara',
        email: '3172011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2aa81922-e55b-49c2-9296-876231a9d833',
        name: 'Pluit',
        email: '3172011005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0c9c11b2-7c9f-4a8e-936a-2562a5e54851',
        name: 'Tanjung Priok',
        email: '3172021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7bd91196-3570-45f1-9b6c-8b92d7f2bc83',
        name: 'Sungai Bambu',
        email: '3172021004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '73149811-c8fd-495c-aaa8-2f680e3fd0a9',
        name: 'Kebon Bawang ',
        email: '3172021005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '73b5f4cc-9d78-41af-b686-dc7128b932f1',
        name: 'Warakas',
        email: '3172021007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd189a8b4-22ed-4fce-9211-e39c0bfc3852',
        name: 'Sunter Jaya ',
        email: '3172021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7f2fe045-0a86-4a84-b912-49a4eed59112',
        name: 'Sunter Agung',
        email: '3172021006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a6a4dffb-1d76-4623-a9f3-283804473f15',
        name: 'Papanggo',
        email: '3172021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5e7a03b0-e794-4ae9-9635-4d0d5b084ec6',
        name: 'Rawabadak Selatan',
        email: '3172031006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd7d65e53-1b95-415e-a564-d5386d792d8f',
        name: 'Koja',
        email: '3172031001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '77518810-6763-4f95-9166-c5435b13e244',
        name: 'Rawabadak Utara',
        email: '3172031004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f62c8c24-13dd-40f9-a638-0382ee9b5022',
        name: 'Lagoa',
        email: '3172031003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4af71a11-d78d-4691-8ae3-ad085e76557e',
        name: 'Tugu Utara',
        email: '3172031002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ad274b52-52e3-4d23-ae78-321fcacc1a3c',
        name: 'Cilincing',
        email: '3172041001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b417f8c7-395a-4f38-beb5-3203b45b2cd3',
        name: 'Kalibaru',
        email: '3172041004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '9317d468-5f91-4cc6-8ded-dac8d4f75ef8',
        name: 'Semper Barat',
        email: '3172041007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '630033c9-6c49-409f-a266-f78fb3f351cb',
        name: 'Semper Timur',
        email: '3172041005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '3cd71ec5-50f7-4bf4-9b3d-88abfd72a0b9',
        name: 'Marunda ',
        email: '3172041003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'cdf52b9a-9f86-4ca9-9101-9d8417ab2370',
        name: 'Rorotan',
        email: '3172041006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2e79ac33-a352-43c3-829f-4a7b353835b1',
        name: 'Sukapura',
        email: '3172041002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '99505c47-1d6a-4682-b582-3b5fa655745a',
        name: 'Ancol',
        email: '3172051003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'bf173971-83b9-4437-9e0f-85f20b713418',
        name: 'Pademangan Timur',
        email: '3172051001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1324ab8c-7207-4d88-9e89-acc31c4b6259',
        name: 'Pademangan Barat',
        email: '3172051002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1b4ecf99-5246-4d88-b1d1-06b07c4c73a9',
        name: 'Cengkareng Barat',
        email: '3173011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c4049efb-4173-4380-85c4-9cf67a303d94',
        name: 'Cengkareng Timur',
        email: '3173011006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '80e9dfa0-2202-4d3c-bd10-6761c6bef407',
        name: 'Kapuk',
        email: '3173011005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'aefd5c9c-6c32-4970-901a-1576828daa9e',
        name: 'Duri Kosambi',
        email: '3173011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8f32204e-8818-4f4c-8c05-a14f63c5e486',
        name: 'Rawa Buaya',
        email: '3173011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0c97c678-c5c8-459e-b2c3-961e335553f5',
        name: 'Kedaung Kali Angke',
        email: '3173011004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f35ab89e-2313-4a50-92f8-3ab47ec859b4',
        name: 'Grogol',
        email: '3173021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '87649d82-1a33-41f2-a78a-95df3cf00ee2',
        name: 'Jelambar Baru',
        email: '3173021006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8b50f9b8-3e42-4186-be0d-e9209042f7cb',
        name: 'Tanjung Duren Selatan',
        email: '3173021005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0b2254c2-b433-4c80-849e-f7cdd213feb0',
        name: 'Tanjung Duren Utara',
        email: '3173021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '497177fd-e288-41a4-9e8c-1464ae4e6bf9',
        name: 'Tomang',
        email: '3173021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'bc928910-2b1e-4031-9b68-2d67ae3a6429',
        name: 'Jelambar',
        email: '3173021004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1cc90022-acbd-4ced-97e7-3e53f2609346',
        name: 'Wijaya Kusuma',
        email: '3173021007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f9d6c981-b7c6-4c56-a4b1-43fa539872cf',
        name: 'Kalianyar',
        email: '3173041002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '52df181e-17e3-40d1-88b7-d5a293536ba8',
        name: 'Tambora',
        email: '3173041001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'baaab874-aa7a-41c7-b5d1-3776f0961189',
        name: 'Tanah Sereal',
        email: '3173041004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a649d1e6-9535-44b0-85a2-65a7518b362d',
        name: 'Krendang',
        email: '3173041005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd2d36d7d-3f60-46ba-bfa3-9d346dc3dd12',
        name: 'Jembatan Besi',
        email: '3173041006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '78ebe691-bb40-425d-a88e-ee0f08e01662',
        name: 'Angke',
        email: '3173041007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '21b97f53-0842-4457-8f9a-8e8f9f438711',
        name: 'Jembatan Lima',
        email: '3173041008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '443a7527-21fd-45f9-b497-d152f6940fd2',
        name: 'Duri Selatan',
        email: '3173041011@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a1df8882-4e6b-43c9-ac60-47ba123a9565',
        name: 'Pekojan',
        email: '3173041009@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '84a700a7-d603-473b-a7b6-0f2672ab8e35',
        name: 'Duri Utara',
        email: '3173041003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '03534a60-98ac-4937-acee-f8b116e74ba7',
        name: 'Roa Malaka',
        email: '3173041010@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0476a97f-e062-4e74-ae67-a49e0d88b8f0',
        name: 'Taman Sari',
        email: '3173031001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '773962b5-bd62-42c2-94d5-5285357942a3',
        name: 'Glodok',
        email: '3173031007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '141cd723-8eac-4eee-b677-58effc874c44',
        name: 'Mangga Besar',
        email: '3173031005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '33961408-650f-4299-8de8-1e5123aaa6b4',
        name: 'Pinangsia',
        email: '3173031008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f1552096-efae-4c25-ab4d-ac67e9019f50',
        name: 'Krukut',
        email: '3173031002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b021017a-927b-4df2-b3fa-1efaadcc5c45',
        name: 'Tangki',
        email: '3173031004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '9a5bab42-d582-4ba2-afa6-e9cad19a8942',
        name: 'Keagungan',
        email: '3173031006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'dfde1406-8817-4bf8-a11a-6b54a39c3d3e',
        name: 'Maphar',
        email: '3173031003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '49e03a62-09f7-4dcc-a341-92317e3a24d7',
        name: 'Semanan',
        email: '3173061002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f9b450b8-bf5b-40bf-a681-a12a866861d0',
        name: 'Kalideres',
        email: '3173061001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '08b6bd73-6c14-49c2-978d-2127b0ce61cd',
        name: 'Pegadungan',
        email: '3173061005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '348b5615-7b8d-494f-8033-17e802840bf8',
        name: 'Kamal',
        email: '3173061004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e7f3252c-d9b0-4b05-9cfb-198d52cd3dce',
        name: 'Tegal Alur',
        email: '3173061003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5e91ff8d-9629-41fa-b265-78d806022036',
        name: 'Kota Bambu Selatan',
        email: '3173071006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e99eae5a-0da4-4a58-933f-f7e276480092',
        name: 'Palmerah',
        email: '3173071001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7b4cda8b-6158-48fa-8284-38dc241fb113',
        name: 'Jatipulo',
        email: '3173071004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5a9f006b-79b8-4596-9809-69ded509837f',
        name: 'Kota Bambu Utara',
        email: '3173071003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8aa4bc10-6b4e-447d-8878-99625fa6b891',
        name: 'Slipi',
        email: '3173071002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '04be4f82-ed52-471e-9ef8-0de90d41ab02',
        name: 'Jagakarsa',
        email: '3174091001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8e8498a7-43ef-41d8-a92c-424ac47627c9',
        name: 'Ciganjur',
        email: '3174091003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '91a8edfd-74ce-415b-b78b-6710cd492693',
        name: 'Palmeriam',
        email: '3175011004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '9f7ad28c-d00a-43a7-8e42-260694cf2ed7',
        name: 'Kemanggisan',
        email: '3173071005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b5154d44-c76f-47a4-9520-ec438c70b94d',
        name: 'Sukabumi Utara',
        email: '3173051002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e4becfb6-56de-45a9-8751-dec209b480e7',
        name: 'Kedoya Utara',
        email: '3173051006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2c475ef5-646e-4f6b-90ed-ddcd06fe732f',
        name: 'Kedoya Selatan',
        email: '3173051007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '471f49b2-9d7a-468a-a9c3-c525b3bcbd0e',
        name: 'Duri Kepa',
        email: '3173051005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'da2b57d6-e80d-4ce7-80e2-8da23c43eb15',
        name: 'Pegangsaan',
        email: '3171061002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '387ab15b-b09f-4bcf-8224-2c426e2b298d',
        name: 'Kebon Jeruk',
        email: '3173051001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c10281a5-63bd-4d84-ad07-72683d37f5f9',
        name: 'Sukabumi Selatan',
        email: '3173051003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'bb5ca4d0-3986-4405-baad-c19a089cf90a',
        name: 'Kelapa Dua',
        email: '3173051004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5490212e-435d-41ec-a4e4-8aa90c2eb36a',
        name: 'Kembangan Selatan',
        email: '3173081006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1e15fae1-52b7-44d6-bc54-089f2576e34d',
        name: 'Meruya Utara',
        email: '3173081002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1ac1cf3a-899c-4ca2-98e7-011728c90e27',
        name: 'Meruya Selatan',
        email: '3173081003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd040d82b-35da-4b08-a555-81b7fad3b034',
        name: 'Srengseng',
        email: '3173081004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1cad11ad-d245-4ad3-b981-046fa767d4e5',
        name: 'Joglo',
        email: '3173081005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4f93b910-9711-44e9-8b68-5b896d26025e',
        name: 'Kembangan Utara',
        email: '3173081001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '63b5271d-11eb-4a19-bd79-688a8375e7ec',
        name: 'Cideng',
        email: '3171011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '496fb025-e492-4e2d-a586-4112771fcb60',
        name: 'Petojo Utara',
        email: '3171011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7cb76125-229c-425a-915b-0bf782e8b838',
        name: 'Kebon Kelapa',
        email: '3171011005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '69c0ddb7-bfb3-429b-a825-3ed505386a20',
        name: 'Gambir',
        email: '3171011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '622c59bb-fe18-40ed-a637-1b8d9d43f897',
        name: 'Petojo Selatan',
        email: '3171011004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1ea6fe6e-7036-46b3-9d0d-7bbfce4588b3',
        name: 'Duri Pulo',
        email: '3171011006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '9d16cbf4-bf23-4559-8417-015b8fc7dc0e',
        name: 'Mangga Dua Selatan',
        email: '3171021005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '70943622-31f7-4035-8beb-7c27792348b4',
        name: 'Karang Anyar',
        email: '3171021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8d497593-3d65-432e-bd92-93fb2bb8d4ad',
        name: 'Pasar Baru',
        email: '3171021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1ef385b2-0748-4c8e-8260-abddda043628',
        name: 'Gunung Sahari Utara',
        email: '3171021004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '47a13c5c-565e-445f-af73-26bbc2353316',
        name: 'Kartini',
        email: '3171021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8b5cdded-3004-4027-a177-045ee4b660f3',
        name: 'Gunung Sahari Selatan',
        email: '3171031005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd8494b7d-57d2-4861-a801-a9bc9d3c3bb2',
        name: 'Kebon Kosong',
        email: '3171031002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ea14e26f-9481-40f5-bd5a-279ba1049352',
        name: 'Kemayoran',
        email: '3171031001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd672ba00-4067-406f-8559-adae147d4572',
        name: 'Serdang',
        email: '3171031004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6b628e71-f272-45a1-a6e2-88a7474d1587',
        name: 'Harapan Mulia',
        email: '3171031003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b40f3bc5-3b38-4022-b740-b6bb55f673d9',
        name: 'Utan Panjang',
        email: '3171031008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '07b3cf49-9a10-497a-bcb2-53616c8afb9e',
        name: 'Cempaka Baru',
        email: '3171031006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0f73807b-6af5-4626-a666-89e9a1c58fa2',
        name: 'Sumur Batu',
        email: '3171031007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1cbbe9f7-986d-425d-a5a5-bc7c07f5267b',
        name: 'Senen',
        email: '3171041001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0f13b7a8-9d12-4117-8584-7a913ab96d0f',
        name: 'Kwitang',
        email: '3171041005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6b2f6608-9bc4-432f-ac65-b6ecbd42cce9',
        name: 'Kenari',
        email: '3171041002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b03d9445-a663-4e6c-af72-6c206aead17f',
        name: 'Paseban',
        email: '3171041003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7022f724-b160-46fb-96f7-91834d57640b',
        name: 'Bungur',
        email: '3171041006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2c562d0d-37bc-4194-b9ea-5c20c72928c4',
        name: 'ramat',
        email: '3171041004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '91b5f94f-f057-4061-a49d-c268c3404955',
        name: 'Cempaka Putih Barat',
        email: '3171051002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4ea2a583-ac70-4304-b856-83461525ef68',
        name: 'Cempaka Putih Timur',
        email: '3171051001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'fe30d908-6a9b-450e-8a6c-5e69de284334',
        name: 'Rawasari',
        email: '3171051003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '19d9610e-db53-4b4c-9f7d-e42215b5e966',
        name: 'Kebon Sirih',
        email: '3171061005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'cc0d0b45-6613-4e9c-b601-c79702edb10f',
        name: 'Gondangdia',
        email: '3171061004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a63eeb3e-375e-4b81-807a-14a382d649ec',
        name: 'Menteng',
        email: '3171061001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c75872cd-628c-48c8-a949-8745a296d4bc',
        name: 'Cikini',
        email: '3171061003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b2aa6d52-c577-44cf-b978-219c72bb3aa3',
        name: 'Kampung Bali',
        email: '3171071007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '83ab0567-d2bd-429e-8507-07d32574d2fa',
        name: 'Kebon Kacang',
        email: '3171071006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8f0c1d07-b20d-419e-b1b2-ff718e1bfda3',
        name: 'Kebon Melati',
        email: '3171071005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'cb5ed175-6eda-4ab0-80f5-a2adcaec1fd9',
        name: 'Karet Tengsin',
        email: '3171071003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '89e07d9e-ca87-4b12-8124-ec868baff561',
        name: 'Bendungan Hilir',
        email: '3171071002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '78942fff-7111-4d3b-8c1b-8e515c11f5f8',
        name: 'Petamburan',
        email: '3171071004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7aa96e7e-9ccc-4774-8b0a-065552780425',
        name: 'Gelora',
        email: '3171071001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'fb424249-16f1-4415-8da8-160ba885dc3d',
        name: 'Johar Baru',
        email: '3171081001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8c2c6bca-28de-4609-9c21-70296b077ec6',
        name: 'Galur',
        email: '3171081003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f8696678-fc9b-46be-87a6-27b7fdead77a',
        name: 'Tanah Tinggi',
        email: '3171081004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4d2d41a8-581f-409a-b1fb-ee0922e057dd',
        name: 'Kampung Rawa',
        email: '3171081002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5190e0b3-5962-4059-9171-a20a335d95d8',
        name: 'Guntur',
        email: '3174021007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a39e7013-8d0e-4724-9c47-0acdf670ba98',
        name: 'Setiabudi',
        email: '3174021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f657e136-2a05-445e-afe3-13152107afad',
        name: 'Menteng Atas',
        email: '3174021005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '670f3b1d-8d62-446d-9486-4fc5112054e8',
        name: 'Karet Kuningan',
        email: '3174021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'be564fe6-04ec-44b8-8717-eae24e2ff9f0',
        name: 'Pasar Manggis',
        email: '3174021006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c253ad58-bec5-4e0a-95c2-6488d58f6737',
        name: 'Kuningan Timur',
        email: '3174021008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a863a36d-a172-4cc1-a92f-6ab4bca690f1',
        name: 'Karet',
        email: '3174021004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7d6be17d-1790-43f0-8324-642aedd497e0',
        name: 'Karet Semanggi',
        email: '3174021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '171e27bf-d947-4d27-af7e-826a1f3f0e37',
        name: 'Manggarai',
        email: '3174011007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b7134ced-8b1f-4b18-99a3-15f7404dd500',
        name: 'Kebon Baru',
        email: '3174011004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b08c0abf-0210-40d8-80c4-06cf15495645',
        name: 'Menteng Dalam',
        email: '3174011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '19d30816-8fb5-4496-b8f2-3b19e480a1a1',
        name: 'Tebet Barat',
        email: '3174011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0ab8273b-eece-44f6-8d5c-44d65caaba78',
        name: 'Manggarai Selatan',
        email: '3174011006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0a905ea3-0c17-4bf1-8096-bb96296b2cf9',
        name: 'Tebet Timur',
        email: '3174011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '614fdc9a-d5c6-4f92-ba13-b21bf3836454',
        name: 'Bukit Duri',
        email: '3174011005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2d8b9687-6833-495d-a256-4ffdb5462696',
        name: 'Rawajati',
        email: '3174081003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c1f75eb5-5def-430a-bf3d-84a9e30e7573',
        name: 'Pancoran',
        email: '3174081001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '96a9291e-f9d4-4df0-b28f-2523ab820dff',
        name: 'Cikoko',
        email: '3174081006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c0e96ee0-38d3-4389-b651-08f749e7216b',
        name: 'Duren Tiga',
        email: '3174081004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1d076094-69a6-4b5b-8ed0-f3f2cb1ffe0a',
        name: 'Pengadegan',
        email: '3174081005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd891a441-40f0-45ce-8b08-2550b3fee125',
        name: 'Kalibata',
        email: '3174081002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '96802e7b-6402-4ea9-b1c6-e22dabfc70f5',
        name: 'Bangka',
        email: '3174031002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '3f27e8c6-2a57-44f5-9d74-4bc2f86dbc4b',
        name: 'Mampang Prapatan',
        email: '3174031001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c39a3c97-5feb-4cac-a796-3667744834c6',
        name: 'Pela Mampang',
        email: '3174031003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6334f9db-bd29-40f9-824b-add9992be604',
        name: 'Kuningan Barat',
        email: '3174031005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6f0d490b-9878-4d93-85c1-34963880887c',
        name: 'Tegal Parang',
        email: '3174031004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'be66c2bb-a435-481a-aeb2-2301bbf19d8c',
        name: 'Pondok Pinang',
        email: '3174051002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '426d3b4c-a237-4807-a027-2253e561f6c1',
        name: 'Grogol Utara',
        email: '3174051004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5f687ef7-2030-446d-859c-5370e7d02aa4',
        name: 'Grogol Selatan',
        email: '3174051005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0f26535b-5397-4b5f-afa9-81876256477f',
        name: 'Cipulir',
        email: '3174051003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8b6f91bf-ad82-4f32-a2c5-565561fda3eb',
        name: 'Senayan',
        email: '3174071006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ec6ea216-f14f-4e2d-8311-ab43c65322ab',
        name: 'Rawa Barat',
        email: '3174071005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7020c904-5345-40b8-9a40-771860029085',
        name: 'Melawai',
        email: '3174071001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a8e9a27b-dc47-4f31-b310-89950c6b2cf5',
        name: 'Cipete Utara',
        email: '3174071010@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7d9da49e-5ea7-4cf9-b171-cd54f9a0191f',
        name: 'Gandaria Utara',
        email: '3174071009@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '60ab5eb4-6d50-48e3-9825-8bf3e84b96aa',
        name: 'Petogogan',
        email: '3174071008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '29a3bf8c-c335-4dd2-9049-cff5730a24a2',
        name: 'Gunung',
        email: '3174071002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd0fa5025-5ca3-469e-a5fa-0db8838035c8',
        name: 'Pulo',
        email: '3174071007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b265db56-b53a-4aab-b846-d7c6876e29b9',
        name: 'Selong',
        email: '3174071004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8618c02f-430a-4e2c-a4b8-d6bc72dd2e41',
        name: 'Kramat Pela',
        email: '3174071003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '86b6ad2b-efd5-4f87-97e1-5d1fa4109426',
        name: 'Pesanggrahan',
        email: '3174101001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2228274f-6248-4e0b-a33a-8217856abaa4',
        name: 'Bintaro',
        email: '3174101002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd388ac79-319f-477f-afcc-6642ae4ebffb',
        name: 'Ulujami',
        email: '3174101005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1f44434e-2d4b-413b-86cf-01666a257af6',
        name: 'Petukangan Utara',
        email: '3174101003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b0ec9dc1-ca39-4cfb-bee6-5715aafd526f',
        name: 'Petukangan Selatan',
        email: '3174101004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '26818638-bde7-4f1d-92fe-41db2be87734',
        name: 'Cilandak Barat',
        email: '3174061001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '92b29226-7083-4527-a8dd-7ccafb756caa',
        name: 'Pondok Labu',
        email: '3174061003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '46a2e534-05a0-4673-84b5-7a6ba8b92ef1',
        name: 'Lebak Bulus',
        email: '3174061002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '41165ea4-e528-484e-9d19-3150db5b6bae',
        name: 'Gandaria Selatan',
        email: '3174061004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e68f64b5-759e-49ef-8e99-a621e0af2fde',
        name: 'Cipete Selatan',
        email: '3174061005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'fca0de7d-42df-46c9-817d-dda28f6a1905',
        name: 'Pejaten Timur',
        email: '3174041005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '439b8a5e-7db9-4d60-8974-0d0d77f4d201',
        name: 'Pasar Minggu',
        email: '3174041001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'afbf50d0-165a-4f2e-89ea-e34ca45b5368',
        name: 'Jatipadang',
        email: '3174041002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8c0bdd01-3fa6-4b99-90ed-c658b0074ef7',
        name: 'Ragunan',
        email: '3174041004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a45a7665-53b4-4806-b8a4-0c6393e8cee5',
        name: 'Cilandak Timur',
        email: '3174041003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f67dc683-ff90-45ad-935c-67ce1b3a9b21',
        name: 'Kebagusan ',
        email: '3174041007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '522c210b-091e-4a12-bba0-f20135a856b8',
        name: 'Pejaten Barat',
        email: '3174041006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c063d3f4-0285-4778-9baf-27bbcf8bab24',
        name: 'Cipedak',
        email: '3174091006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '439e9212-965a-462a-8256-1cf16e5701dd',
        name: 'Lenteng Agung',
        email: '3174091004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b57c7c1f-8a06-4646-a485-84fa44d51122',
        name: 'Tanjung Barat',
        email: '3174091005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '609a8014-99f5-4690-9a00-aafc29255372',
        name: 'Srengseng Sawah',
        email: '3174091002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '64115ac1-4978-4459-8e23-357dbc6479e4',
        name: 'Kayu Manis',
        email: '3175011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'fb060e1d-dec3-4a50-b9ba-f34a9d9ec23d',
        name: 'Pisangan Baru',
        email: '3175011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '19279da7-a63e-4bae-bf28-b538f19db3ef',
        name: 'Utan Kayu Utara',
        email: '3175011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a9308b23-db8b-4361-887c-63bf8f7bd747',
        name: 'Kebon Manggis',
        email: '3175011005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '291807a3-db12-4056-ac46-42e494705bec',
        name: 'Utan Kayu Selatan',
        email: '3175011006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '293bad06-118d-4840-87c5-11fa21687f35',
        name: 'Rawabunga',
        email: '3175031004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '496f598f-7b90-4ac9-ac19-c2c1dacf9519',
        name: 'Cip. Cempedak',
        email: '3175031005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '88bbfce5-ec6d-4742-875e-1ae338e117ee',
        name: 'Cip. Besar Utara',
        email: '3175031008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ea4f5e75-2c76-492a-a6c7-d3e153416924',
        name: 'Bidaracina',
        email: '3175031002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '00a0e175-acd1-44d0-b01d-3c7a47c87a48',
        name: 'Kampung Melayu',
        email: '3175031001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '2d80552e-4b75-471c-853a-c7472dd44ce1',
        name: 'Cipinang Muara',
        email: '3175031006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c273bec8-3b23-4228-beff-0c12bc80a477',
        name: 'Balimester',
        email: '3175031003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e48db869-1f7a-409f-80a4-9b3ea2a78926',
        name: 'Cip. Besar Selatan',
        email: '3175031007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6bae7fa8-b8b0-457a-a3cb-6cb154a8c410',
        name: 'Cawang',
        email: '3175041007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a304c0f9-de8e-4b57-8fe5-627eab694d3d',
        name: 'Cililitan ',
        email: '3175041006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7287337d-2a4d-41b2-9e9c-75b1974ff203',
        name: 'Kramatjati',
        email: '3175041001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '1f5fa665-dfe9-4cee-9478-0d1a5b550188',
        name: 'Batu Ampar',
        email: '3175041004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '25b2be65-d936-48a6-8bce-06f9df711b3b',
        name: 'Balekambang',
        email: '3175041005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c0c372f2-0a97-45c4-9670-6f7f64bc3608',
        name: 'Tengah ',
        email: '3175041002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '5efa672d-c1ca-47de-92c8-7140db1a2d26',
        name: 'Dukuh',
        email: '3175041003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4021e9cd-98e2-4a8f-ac48-bdde0a522f87',
        name: 'Jatinegara',
        email: '3175061001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '3e5a4220-44fb-45cf-a9bf-9b61ab7c29fa',
        name: 'Rawaterate',
        email: '3175061002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ca112a8f-ea72-47e9-b599-28134b0f84cd',
        name: 'Penggilingan',
        email: '3175061003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e2aedde1-4a63-475c-a60b-029131e8c4a2',
        name: 'Cakung Barat',
        email: '3175061007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'bb17fec2-fc65-4781-9aff-9575b2b0c6dc',
        name: 'Cakung Timur',
        email: '3175061004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ad7ef1f3-7490-427b-9abe-d60529a6ed32',
        name: 'Ujung Menteng',
        email: '3175061006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4036e364-ce19-4ab6-8e4d-14443e33d5c1',
        name: 'Pulogebang',
        email: '3175061005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '29a72d82-d1cb-4b16-9fbd-a6019f492309',
        name: 'Pulogadung',
        email: '3175021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '50195df0-ea0b-401d-b6c2-182ea6b18891',
        name: 'Pisangan Timur',
        email: '3175021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '06590531-8b2a-4d57-b990-43b54a469957',
        name: 'Cipinang ',
        email: '3175021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '66ca7894-bcae-4486-b753-94bbfdc02929',
        name: 'Kayu Putih',
        email: '3175021006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c0f9bde8-fdd6-4125-b306-c4adb46e0306',
        name: 'Jatinegara Kaum',
        email: '3175021004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '339d2ef9-32fe-4806-95b1-820f58559219',
        name: 'Jati',
        email: '3175021007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b688673f-d0e9-44cf-98fc-fb2e4294aac4',
        name: 'Rawamangun',
        email: '3175021005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '85f6aadd-311b-4a8e-8e1d-f808e2a0492d',
        name: 'Gedong',
        email: '3175051001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6a9e8d8d-a272-494c-9d9d-1be9ad1a1a6a',
        name: 'Cijantung',
        email: '3175051003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6778a594-b2c0-4282-9fe1-cc259a61e5ca',
        name: 'Baru ',
        email: '3175051002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '48280f51-8aed-4545-ba49-4f68e0e8467a',
        name: 'Kalisari',
        email: '3175051004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '0014b617-ed0e-424f-8544-117a9981b944',
        name: 'Pekayon',
        email: '3175051005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '34cb3550-a0db-49bf-b5c0-ea6d63de3abc',
        name: 'Klender',
        email: '3175071003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '592096df-feb3-4ba7-b469-fa803241d5ff',
        name: 'Pondok Bambu',
        email: '3175071002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '7dd6abfc-5f3f-4dec-ac5c-4ed3412ee0ed',
        name: 'Duren Sawit',
        email: '3175071001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '679a28b6-a5b6-476a-a78d-75476a74a85e',
        name: 'Malaka Sari',
        email: '3175071005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f8a4d5c7-4283-4e25-8ecd-dfcbb1a0d3d3',
        name: 'Malaka Jaya',
        email: '3175071006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd87b8531-5344-48b6-9544-fe4319cc5381',
        name: 'Pondok Kopi ',
        email: '3175071007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'fb46abf4-ada4-4d8c-905d-785b8981c61b',
        name: 'Pondok Kelapa',
        email: '3175071004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd799b5e8-74d2-4ab0-a8a1-fec7bf7826bf',
        name: 'Cipinang Melayu',
        email: '3175081005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'adaad1b3-9a3a-4d6c-b7b3-25c174f09559',
        name: 'Halim PK',
        email: '3175081004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'f9ae27b3-4d38-42e1-b831-f2aff7b101c0',
        name: 'Kebon Pala',
        email: '3175081003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '87aa84a1-9727-4176-ae76-73ac1a7dac9a',
        name: 'Makasar',
        email: '3175081001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '6238965b-7d2a-458e-9e06-15503c60e531',
        name: 'Pinang Ranti',
        email: '3175081002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '4218cc72-6006-4b59-ba78-039578d12d6f',
        name: 'Susukan ',
        email: '3175091004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '194fc22a-2f50-4f36-aab5-6317126acccf',
        name: 'Rambutan',
        email: '3175091005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e1bd565d-d5ec-4079-b559-705dd2e02b22',
        name: 'Kelapa Dua Wetan',
        email: '3175091003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '07ae9cfe-046e-4920-afba-2db45835a603',
        name: 'Ciracas',
        email: '3175091001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'dbf5b5e4-ad49-4737-8588-07d920549f80',
        name: 'Cibubur',
        email: '3175091002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '62cebfa3-e334-466b-90d2-ecda57d7029e',
        name: 'Lubang Buaya',
        email: '3175101007@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8cf710d0-dcf2-4f8a-9d23-f516707de10c',
        name: 'Bambu Apus',
        email: '3175101006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a99cb30a-971b-4c69-ba2c-3a64967d547b',
        name: 'Setu',
        email: '3175101005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '950e3b06-f405-4371-9030-6105cef3f503',
        name: 'Cipayung',
        email: '3175101001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'ffac2b86-3423-4ac0-bfaa-974c6105e968',
        name: 'Cilangkap',
        email: '3175101002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c0e5e7a1-0ea8-4996-b814-bb9401566a6b',
        name: 'Munjul',
        email: '3175101004@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'c47253b1-7341-4388-89cb-b60d2e5223d2',
        name: 'Pondok Ranggon',
        email: '3175101003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a3083bc1-6186-41c2-9e65-dbde463c95cb',
        name: 'Ceger',
        email: '3175101008@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '59042457-5d18-4da7-9214-9767e92bcdca',
        name: 'Pulau Harapan',
        email: '3101011003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'd9f41684-d587-4f71-820a-db2d510a95b1',
        name: 'Pulau Kelapa',
        email: '3101011002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a29fc6b1-5244-4964-b734-edde5a8aee9d',
        name: 'Pulau Panggang',
        email: '3101011001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'e420341b-19ca-4fd0-a869-d9d5c7bc5cfd',
        name: 'Pulau Tidung',
        email: '3101021002@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'a6a0ca47-ebb9-4479-b6a3-95b323361049',
        name: 'Pulau Pari',
        email: '3101021003@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '8734c8fd-53c1-4578-b36b-d4aee3c15665',
        name: 'Pulau Untung Jawa',
        email: '3101021001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '63077506-3c9d-4fee-9551-ffa9f09f07d8',
        name: 'Kebayoran Lama Utara',
        email: '3174051001@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: '70cc725e-1ab5-4924-afb8-58792afcc498',
        name: 'Kebayoran Lama Selatan',
        email: '3174051006@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      },
      {
        id: 'b242b585-e7ff-448f-8f49-8dfffb13590f',
        name: 'Tugu Selatan',
        email: '3172031005@pantaubanjir.jakarta.go.id',
        password: '$2a$12$O7X2NPxS83dunDU.vRcYWOvReRdOhivGa71J6FcNKPx9GgqJUzhZu',
        active: true,
        createdBy: '54de80f4-fba4-4fcc-874f-2672a03f468e',
        createdAt: date,
        updatedAt: date
      }
    ]);
  },

  // down: (queryInterface, Sequelize) => {},
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('', null, {});
  }
};
'use strict';

module.exports = {
  async up(queryInterface, sequelize) {
    await queryInterface.bulkInsert(
      'Locations',
      [
        {
          externalLocationId: 101,
          friendlyName: 'Downtown Hub',
          city: 'New York',
          state: 'NY',
          email: 'downtown@example.com',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          externalLocationId: 102,
          friendlyName: 'West Coast Branch',
          city: 'Los Angeles',
          state: 'CA',
          email: 'westcoast@example.com',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          externalLocationId: 103,
          friendlyName: 'Midwest Logistics',
          city: 'Chicago',
          state: 'IL',
          email: 'midwest@example.com',
          isActive: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          externalLocationId: 104,
          friendlyName: 'Southern Star Office',
          city: 'Austin',
          state: 'TX',
          email: 'austin@example.com',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          externalLocationId: 105,
          friendlyName: 'Pacific Northwest Center',
          city: 'Seattle',
          state: 'WA',
          email: 'pnw@example.com',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Locations', null, {});
  },

};
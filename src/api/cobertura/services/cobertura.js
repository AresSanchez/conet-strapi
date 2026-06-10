'use strict';

/**
 * cobertura service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::cobertura.cobertura');

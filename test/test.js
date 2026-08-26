import {
  bootstrapViewer,
  getBpmnJS
} from 'bpmn-js/test/helper';

import { expect } from 'chai';

import BpmnJS from 'bpmn-js';
import DmnJS from 'dmn-js';

import AddExporter from '../add-exporter.js';

import AddExporterModule from '../index.js';

import bpmnXML from './process.bpmn';
import dmnXML from './decision.dmn';


describe('add-exporter', function() {

  describe('should extend BpmnJS instance', function() {

    beforeEach(bootstrapViewer(bpmnXML, {
      additionalModules: [
        AddExporterModule
      ],
      exporter: {
        name: 'foo',
        version: 'bar'
      }
    }));


    it('serializing exporter value', async function() {

      // given
      var bpmnJS = getBpmnJS();

      // when
      var result = await bpmnJS.saveXML();

      // then
      expect(result.xml).to.contain('exporter="foo"');
      expect(result.xml).to.contain('exporterVersion="bar"');

    });

  });


  it('should extend existing instance via helper', async function() {

    // given
    var dmnJS = new DmnJS();

    // when
    AddExporter({ name: 'foo', version: 'bar' }, dmnJS);

    // then
    await dmnJS.importXML(dmnXML);

    var result = await dmnJS.saveXML();

    // then
    expect(result.xml).to.contain('exporter="foo"');
    expect(result.xml).to.contain('exporterVersion="bar"');

  });


  describe('should throw on invalid configuration', function() {

    it('exporter config missing', function() {

      expect(function() {

        new BpmnJS({
          additionalModules: [
            AddExporterModule
          ]
        });

      }).to.throw('config.exporter = { name, version } not configured');
    });


    it('exporter config invalid props', function() {

      expect(function() {

        new BpmnJS({
          additionalModules: [
            AddExporterModule
          ],
          exporter: {}
        });

      }).to.throw('config.exporter = { name, version } missing required props');
    });

  });

});
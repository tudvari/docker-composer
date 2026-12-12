/*eslint no-undef: "warn"*/
const {describe, it, expect} = require('@jest/globals')
const fs = require('fs');
const composer = require('../index');
const YML = require('js-yaml');
const {spawnSync} = require('child_process');
const os = require('os');
const path = require('path');
const process = require('process');

describe('composer', function() {
  it('Should equal', function() {
    const expectedYML = YML.load(fs.readFileSync('./tests/test_datas/first.yml'), 'utf-8');
    const result = composer.generate(JSON.parse(fs.readFileSync('./tests/test_datas/first.json')));
    const actualYML = YML.load(result, 'utf-8');

    expect(YML.dump(actualYML)).toEqual(YML.dump(expectedYML));
  });

  it('Validator test - invalid', function() {
      expect(() => composer.generate(JSON.parse(fs.readFileSync('./tests/test_datas/invalid_input.json')))).toThrow('Invalid input!');
  });

  it('accepts current Compose fields without a version and preserves unknown fields by default', function() {
    const config = {
      name: 'compose-spec-test',
      services: {
        web: {
          image: 'nginx:latest',
          profiles: ['debug'],
          pull_policy: 'missing',
          future_compose_field: {enabled: true},
        },
      },
    };

    const result = YML.load(composer.generate(config));
    expect(result.name).toBe(config.name);
    expect(result.services.web.future_compose_field).toEqual({enabled: true});
  });

  it('can reject unknown fields while continuing to validate known fields', function() {
    const config = {services: {web: {image: 'nginx', future_compose_field: true}}};
    const invalidKnownField = {services: {web: {image: 42, future_compose_field: true}}};

    expect(() => composer.generate(config, {allowUnknownFields: false})).toThrow('Invalid input!');
    expect(() => composer.generate(invalidKnownField)).toThrow('Invalid input!');
  });

  it('accepts Compose x- extensions in strict mode', function() {
    const config = {
      'x-team': {owner: 'platform'},
      services: {
        web: {
          image: 'nginx:latest',
          'x-purpose': 'frontend',
        },
      },
    };

    expect(YML.load(composer.generate(config, {allowUnknownFields: false}))).toEqual(config);
  });

  it('rejects invalid validation options', function() {
    expect(() => composer.generate({}, null)).toThrow(TypeError);
    expect(() => composer.generate({}, {allowUnknownFields: 'false'})).toThrow(TypeError);
  });

  it('supports composed files with includes, configs, secrets, long dependencies, and modern builds', function() {
    const config = {
      name: 'compose-spec-feature-test',
      include: [{
        path: './shared/compose.yaml',
        project_directory: './shared',
        env_file: './shared/.env',
      }],
      services: {
        api: {
          build: {
            context: '.',
            dockerfile_inline: 'FROM alpine\nRUN true',
            args: {APP_MODE: 'test'},
            additional_contexts: {shared: './shared'},
          },
          depends_on: {
            db: {condition: 'service_healthy', restart: true, required: true},
          },
          configs: [{source: 'app-config', target: '/etc/app/config.yml'}],
          secrets: ['db-password'],
          develop: {
            watch: [{path: './src', action: 'sync', target: '/app'}],
          },
        },
        db: {
          image: 'postgres:16',
          healthcheck: {
            test: ['CMD-SHELL', 'pg_isready'],
            interval: '10s',
            timeout: '5s',
            retries: 5,
          },
        },
      },
      configs: { 'app-config': {file: './config.yml'} },
      secrets: { 'db-password': {file: './db-password.txt'} },
    };

    expect(YML.load(composer.generate(config, {allowUnknownFields: false}))).toEqual(config);
  });

  it('produces Compose CLI-compatible YAML', function() {
    const dockerVersion = spawnSync('docker', ['compose', 'version'], {stdio: 'ignore'});
    if (dockerVersion.status !== 0) {
      if (process.env.CI) {
        throw new Error('Docker Compose CLI is required in CI.');
      }
      return;
    }

    const config = {
      name: 'docker-composer-compatibility-test',
      services: {
        web: {
          image: 'nginx:latest',
          profiles: ['debug'],
          pull_policy: 'missing',
          init: true,
        },
      },
    };
    const composePath = path.join(os.tmpdir(), `docker-composer-${process.pid}.yaml`);

    try {
      fs.writeFileSync(composePath, composer.generate(config));
      const result = spawnSync(
          'docker',
          ['compose', '-f', composePath, 'config', '--quiet'],
          {encoding: 'utf8'},
      );
      expect(result.status).toBe(0);
    } finally {
      fs.rmSync(composePath, {force: true});
    }
  });
});

# Release Notes

## Version 6.0.0 (12.12.2026)
- Update validation and TypeScript types to the current Compose Specification
- Make the deprecated `version` field optional
- Preserve unknown fields by default, with an opt-in strict validation mode
- Add Compose CLI compatibility and current-spec regression tests

### Breaking changes
- Unknown fields are now accepted by default; set `allowUnknownFields: false` to reject fields outside the bundled specification.

## Version 5.2.4 (22.09.2026)
- Update dependencies

## Version 5.2.3 (26.03.2026)
- Update dependencies

## Version 5.2.2 (15.03.2026)
- Update dependencies
- Migrate from mocha to jest

## Version 5.2.1 (21.12.2025)
- Update dependencies

## Version 5.2.0 (23.04.2025)
- Adding attachable keyword support for network configuration

## Version 5.1.1 (05.01.2025)
- Update dependencies

## Version 5.1.0 (26.05.2024)
- Update dependencies
- Support aux_addresses keyword in network/ipam config object
- Support attachable keyword in network config object

## Version 5.0.2 (21.10.2023)
- Update dependencies

## Version 5.0.1 (19.09.2023)
- Update dependencies

## Version 5.0.0 (29.12.2022)
- Reorganize code base
- Update dependencies
- Change code style

## Version 4.1.3 (22.12.2022)
- Remove gulp
- Update dependencies

## Version 4.1.2 (05.11.2022)
- Maintenance release, dependency updates

## Version 4.1.1 (27.03.2022)
- Maintenance release, dependency updates

## Version 4.1.0 (23.03.2022)
- Extending networking schema with name property. (Thanks @shoxxdj)
- dependency updates

## Version 4.0.3 (18.01.2022)
- Maintenance release, dependency updates

## Version 4.0.2 (27.09.2021)
- Maintenance release, dependency updates

## Version 4.0.1 (31.03.2021)
- Maintenance release, dependency updates

## Version 4.0.0 (31.12.2020)
- Typescript type definitions

## Version 3.1.13 (23.10.2020)
- Maintenance release, dependency updates

## Version 3.1.12 (17.10.2020)
- Maintenance release, dependency updates

## Version 3.1.11 (11.10.2020)
- Maintenance release, dependency updates

## Version 3.1.10 (08.10.2020)
- Maintenance release, dependency updates

## Version 3.1.9 (30.09.2020)
- Maintenance release, dependency updates

## Version 3.1.8 (02.04.2020)
- Dependency update

## Version 3.1.7 (21.03.2020)
- Vulnerable dependency update
    * More details: https://github.com/advisories/GHSA-7fhm-mqm4-2wp7

#### Version 3.1.6 (2019.12.01)
- Update dependencies

#### Version 3.1.5 (2019.11.24)
- Update dependencies
- Use nyc instead of istanbul
- Published package optimalization

#### Version 3.1.4 ( 2019.07.11)
- Update dependencies for security reason

#### Version 3.1.3 ( 2019.06.05)
- Update dependencies

## Version 3.1.2 ( 2019.01.06)
- Update dependencies

## Version 3.1.1 ( 2018.12.12 )
- Schema loading fix (thanks for andrepurnomo)

## Version 3.1.0 ( 2018.12.09 )
- Introduce JSON schema for input validation
- Version 3 Compose file format support

## Version 3.0.1 (2018.04.15)
- Remove npm package from dependencies.

## Version 3.0.0 (2018.04.15)
- Change from callback to Promise for async/await support.

## Version 2.0.2 (2017.12.29)
- Refresh dependencies.

## Version 2.0.1 (2017.01.03)
- Code Quality improvements, new eslint ruleset, editorconfig, etc..

## Version 2.0.0 (2016.05.03)
- Tons of new implemented keywords many thanks to Alex.

## Version 1.0.7 (2016.04.29)

- Fixed a bug that was preventing the docker-compose to read array/object variables from the generated YML file
- New implemented keywords: volumes

## Version 1.0.6 (2015.11.08)

- New implemented keywords: cpu_shares

## Version 1.0.5 (2015.10.29)

- New implemented keywords: mem_limit, memswap_limit

## Version 1.0.4 (2015.10.21)

- Small fixes

## Version 1.0.3 (2015.10.21)

- New implemented keywords: dns, dns_search

## Version 1.0.2 (2015.10.20)

- Small js fixes
- New implemented keywords: expose, command

## Version 1.0.0 and Version 1.0.1 (2015.10.14)

- First public version released
- Supported keywords: ports, environment, extra_hosts, imag e

import type { IConfiguration } from 'dependency-cruiser'

type BuiltInModules = NonNullable<
    NonNullable<IConfiguration['options']>['builtInModules']
>

const config: IConfiguration = {
    extends: '@jubstaa/config/dist/dependency-cruiser.js',
    forbidden: [
        {
            name: 'not-to-spec',
            comment:
                'This module depends on a spec (test) file. The responsibility of a spec file is to test code. ' +
                "If there's something in a spec that's of use to other modules, it doesn't have that single " +
                'responsibility anymore. Factor it out into (e.g.) a separate utility/ helper or a mock.',
            severity: 'error',
            from: {},
            to: {
                path: '[.](?:spec|test)[.](?:js|mjs|cjs|jsx|ts|mts|cts|tsx)$',
            },
        },
        {
            name: 'not-to-dev-dep',
            severity: 'error',
            comment:
                "This module depends on an npm package from the 'devDependencies' section of your " +
                'package.json. It looks like something that ships to production, though. To prevent problems ' +
                "with npm packages that aren't there on production declare it (only!) in the 'dependencies'" +
                'section of your package.json. If this module is development only - add it to the ' +
                'from.pathNot re of the not-to-dev-dep rule in the dependency-cruiser configuration',
            from: {
                path: '^()',
                pathNot: [
                    '[.](?:spec|test)[.](?:js|mjs|cjs|jsx|ts|mts|cts|tsx)$',
                    '^packages/shared/scripts/',
                    '(^|/)[^/]+[.]config[.](?:js|mjs|cjs|ts)$',
                    '(^|/)test-setup[.]ts$',
                ],
            },
            to: {
                dependencyTypes: ['npm-dev'],
                dependencyTypesNot: ['type-only'],
                pathNot: ['node_modules/@types/'],
            },
        },
    ],
    options: {
        builtInModules: {
            add: [
                'bun',
                'bun:ffi',
                'bun:jsc',
                'bun:sqlite',
                'bun:test',
                'bun:wrap',
                'detect-libc',
                'undici',
                'ws',
            ],
        } as BuiltInModules,
        detectProcessBuiltinModuleCalls: true,
        exclude: {
            path: ['(^|/)(\\.expo|dist|coverage)/'],
        },
    },
}

export default config

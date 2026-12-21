export const hooks = {
  readPackage(pkg) {
    // Typography still pins a vulnerable parser. Match the npm override.
    if (
      pkg.name === '@tailwindcss/typography' &&
      pkg.dependencies?.['postcss-selector-parser'] === '6.0.10'
    ) {
      pkg.dependencies['postcss-selector-parser'] = '^6.1.6'
    }

    // ESLint plugins need the TypeScript 6 compiler API, while the project
    // uses TypeScript 7 for type checking.
    const needsCompilerApi =
      pkg.name.startsWith('@typescript-eslint/') ||
      ['typescript-eslint', 'ts-api-utils', 'ts-declaration-location'].includes(
        pkg.name,
      )
    if (needsCompilerApi && pkg.peerDependencies?.typescript) {
      const range = pkg.peerDependencies.typescript
      pkg.dependencies = { ...pkg.dependencies, typescript: range + ' ^6.0.3' }
      delete pkg.peerDependencies.typescript
    }
    return pkg
  },
}


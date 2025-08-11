# VS Code Setup for Dashboard App Frontend

This project is configured with ESLint and Prettier for code quality and formatting.

## Required Extensions

Install these VS Code extensions for the best development experience:

1. **ESLint** (`dbaeumer.vscode-eslint`) - For linting and error highlighting
2. **Prettier** (`esbenp.prettier-vscode`) - For code formatting
3. **TypeScript** (`ms-vscode.vscode-typescript-next`) - For TypeScript support

## Features

### Format on Save
- All files are automatically formatted when you save
- Prettier handles formatting according to `.prettierrc` rules
- ESLint automatically fixes auto-fixable issues

### Error Highlighting
- ESLint errors and warnings are displayed inline
- Problems panel shows all linting issues
- Hover over errors to see details

### Auto-fix on Save
- ESLint automatically fixes issues that can be resolved
- Imports are automatically organized
- Code is formatted according to Prettier rules

## Configuration Files

- `.eslintrc.json` - ESLint rules and configuration
- `.prettierrc` - Prettier formatting rules
- `.vscode/settings.json` - VS Code workspace settings
- `.vscode/extensions.json` - Recommended extensions

## Commands

- `npm run lint` - Check for linting issues
- `npm run eslint:fix` - Fix auto-fixable ESLint issues
- `npm run prettier:fix` - Format all files with Prettier

## Troubleshooting

If you don't see ESLint errors or formatting isn't working:

1. Make sure you have the required extensions installed
2. Reload VS Code window (`Cmd+Shift+P` → "Developer: Reload Window")
3. Check the Output panel for ESLint or Prettier errors
4. Verify your file is in the correct format (`.ts`, `.tsx`, `.js`, `.jsx`)

## TypeScript Version Note

The project uses TypeScript 5.9.2, which may show a warning in ESLint. This is normal and doesn't affect functionality.

const fs = require('fs');
const path = require('path');

// Get module name from command line arguments
const moduleName = process.argv[2];

if (!moduleName) {
  console.error('Error: Module name is required');
  console.log('Usage: node scripts/generate-module.js <module-name>');
  process.exit(1);
}

// Convert module name to kebab-case if needed
const kebabCaseName = moduleName.toLowerCase().replace(/\s+/g, '-');
const camelCaseName = kebabCaseName.replace(/-([a-z])/g, (g) =>
  g[1].toUpperCase(),
);
const pascalCaseName =
  camelCaseName.charAt(0).toUpperCase() + camelCaseName.slice(1);

// Define the base directory
const baseDir = path.join(
  __dirname,
  '..',
  'src',
  'app',
  'modules',
  kebabCaseName,
);

// Create directory if it doesn't exist
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
  console.log(`✓ Created directory: ${baseDir}`);
} else {
  console.log(`⚠ Directory already exists: ${baseDir}`);
}

// Template for controller.ts
const controllerTemplate = `import httpStatus from 'http-status';
import { catchAsync } from '../../../utils/catch-async';
import { sendResponse } from '../../../utils/send-response';
import { ${camelCaseName}Services } from './${kebabCaseName}.service';

const getAll${pascalCaseName}s = catchAsync(async (req, res) => {
  const result = await ${camelCaseName}Services.getAll${pascalCaseName}s(req as any);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: '${pascalCaseName}s fetched successfully',
    data: result,
  });
});

const create${pascalCaseName} = catchAsync(async (req, res) => {
  const result = await ${camelCaseName}Services.create${pascalCaseName}(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: '${pascalCaseName} created successfully',
    data: result,
  });
});

export const ${camelCaseName}Controllers = {
  getAll${pascalCaseName}s,
  create${pascalCaseName},
};
`;

// Template for interface.ts
const interfaceTemplate = `import { Types } from 'mongoose';

export type I${pascalCaseName} = {
  _id: Types.ObjectId;
  name: string;
  // Add your fields here
  createdAt?: Date;
  updatedAt?: Date;
};
`;

// Template for model.ts
const modelTemplate = `import { model, Schema } from 'mongoose';
import { type I${pascalCaseName} } from './${kebabCaseName}.interface';

const ${pascalCaseName}Schema = new Schema<I${pascalCaseName}>(
  {
    name: { type: String, required: true },
    // Add your schema fields here
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const ${pascalCaseName} = model<I${pascalCaseName}>('${pascalCaseName}', ${pascalCaseName}Schema);
`;

// Template for route.ts
const routeTemplate = `import { Router } from 'express';
import { auth } from '../../../middlewares/auth';
import { validateHeaders } from '../../../middlewares/validate-headers';
import { validateRequest } from '../../../middlewares/validate-request';
import { UserRoles } from '../../../utils/roles';
import { ${camelCaseName}Controllers } from './${kebabCaseName}.controller';
import { ${camelCaseName}Validation } from './${kebabCaseName}.validation';

const router = Router();

router.get('/', ${camelCaseName}Controllers.getAll${pascalCaseName}s);

router.post(
  '/',
  validateHeaders,
  validateRequest(${camelCaseName}Validation.create${pascalCaseName}Validation),
  auth(UserRoles.ADMIN, UserRoles.DEV),
  ${camelCaseName}Controllers.create${pascalCaseName},
);

export const ${camelCaseName}Routes = router;
`;

// Template for service.ts
const serviceTemplate = `import QueryBuilder from 'mongoose-dynamic-querybuilder';
import { I${pascalCaseName} } from './${kebabCaseName}.interface';
import { ${pascalCaseName} } from './${kebabCaseName}.model';

const getAll${pascalCaseName}s = async (req: any) => {
  const ${camelCaseName}sQuery = new QueryBuilder(${pascalCaseName}.find({}), req.query);
  await ${camelCaseName}sQuery
    .filter()
    .extraFilter()
    .search([]) // Add searchable fields here
    .sort()
    .paginate()
    .fields()
    .applyExclusions();

  const [${camelCaseName}s, total${pascalCaseName}s] = await Promise.all([
    ${camelCaseName}sQuery.modelQuery,
    ${camelCaseName}sQuery.countTotal(),
  ]);

  return { ${camelCaseName}s, total${pascalCaseName}s };
};

const create${pascalCaseName} = async (body: I${pascalCaseName}) => {
  const result = await ${pascalCaseName}.create(body);
  return result;
};

export const ${camelCaseName}Services = {
  getAll${pascalCaseName}s,
  create${pascalCaseName},
};
`;

// Template for validation.ts
const validationTemplate = `import { z } from 'zod';

const create${pascalCaseName}Validation = z.object({
  // Add your validation schema here
});

export const ${camelCaseName}Validation = {
  create${pascalCaseName}Validation,
};
`;

// Files to create
const files = [
  { name: `${kebabCaseName}.controller.ts`, content: controllerTemplate },
  { name: `${kebabCaseName}.interface.ts`, content: interfaceTemplate },
  { name: `${kebabCaseName}.model.ts`, content: modelTemplate },
  { name: `${kebabCaseName}.route.ts`, content: routeTemplate },
  { name: `${kebabCaseName}.service.ts`, content: serviceTemplate },
  { name: `${kebabCaseName}.validation.ts`, content: validationTemplate },
];

// Create files
files.forEach((file) => {
  const filePath = path.join(baseDir, file.name);

  if (fs.existsSync(filePath)) {
    console.log(`⚠ File already exists: ${file.name}`);
  } else {
    fs.writeFileSync(filePath, file.content, 'utf8');
    console.log(`✓ Created file: ${file.name}`);
  }
});

// Update routes/index.ts
const routesIndexPath = path.join(
  __dirname,
  '..',
  'src',
  'app',
  'routes',
  'index.ts',
);

if (fs.existsSync(routesIndexPath)) {
  let routesContent = fs.readFileSync(routesIndexPath, 'utf8');

  // Check if import already exists
  const importStatement = `import { ${camelCaseName}Routes } from '../modules/${kebabCaseName}/${kebabCaseName}.route';`;
  const routeEntry = `  {
    path: '/${kebabCaseName}',
    route: ${camelCaseName}Routes,
  },`;

  if (!routesContent.includes(importStatement)) {
    // Add import after the last import statement
    const lines = routesContent.split('\n');
    let lastImportLineIndex = -1;

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim().startsWith('import ')) {
        lastImportLineIndex = i;
      }
    }

    if (lastImportLineIndex !== -1) {
      // Insert import after the last import line
      lines.splice(lastImportLineIndex + 1, 0, importStatement);
      routesContent = lines.join('\n');
    }

    // Add route to moduleRoutes array
    const moduleRoutesStart = routesContent.indexOf('const moduleRoutes = [');
    if (moduleRoutesStart !== -1) {
      const moduleRoutesEnd = routesContent.indexOf('];', moduleRoutesStart);
      if (moduleRoutesEnd !== -1) {
        const beforeRoutes = routesContent.slice(0, moduleRoutesEnd);
        const afterRoutes = routesContent.slice(moduleRoutesEnd);
        routesContent = beforeRoutes + routeEntry + '\n' + afterRoutes;
      }
    }

    fs.writeFileSync(routesIndexPath, routesContent, 'utf8');
    console.log(`✓ Updated src/app/routes/index.ts`);
  } else {
    console.log(`⚠ Route already exists in src/app/routes/index.ts`);
  }
} else {
  console.log(`⚠ Could not find src/app/routes/index.ts`);
}

console.log(`\n✅ Module "${kebabCaseName}" generated successfully!`);
console.log(`📁 Location: ${baseDir}`);
console.log(`\n📝 Next steps:`);
console.log(`   1. Update the interface in ${kebabCaseName}.interface.ts`);
console.log(`   2. Update the model schema in ${kebabCaseName}.model.ts`);
console.log(
  `   3. Update the validation schemas in ${kebabCaseName}.validation.ts`,
);
console.log(
  `   4. Implement your business logic in ${kebabCaseName}.service.ts`,
);

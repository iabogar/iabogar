const fs = require('fs');
const path = require('path');

// Páginas pendientes con sus rutas
const paginas = [
  'src/app/dashboard/prompts/[categoria]/page.tsx',
  'src/app/dashboard/prompts/[categoria]/[id]/page.tsx',
  'src/app/dashboard/expediente/[id]/page.tsx',
  'src/app/dashboard/investigacion/page.tsx',
  'src/app/dashboard/redaccion/page.tsx',
  'src/app/dashboard/revision/page.tsx',
  'src/app/dashboard/presentacion/page.tsx',
  'src/app/planes/page.tsx',
];

// Botón dorado 3D
const botonDorado = `<Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl font-semibold text-[#07182B] flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                style={{
                  background: "linear-gradient(180deg, #E4D2A4 0%, #DAA520 40%, #B8860B 100%)",
                  boxShadow: "0 4px 0 #8B6914, 0 8px 16px rgba(218,165,32,0.4)",
                }}
              >
                ← Dashboard
              </Link>`;

// Patrones a buscar y reemplazar
const patrones = [
  // Patrón 1: <button onClick={() => router.push("/dashboard")} className="text-white/70 hover:text-white text-2xl">←</button>
  {
    regex: /<button\s+onClick=\{\(\)\s*=>\s*router\.push\("\/dashboard"\)\}\s+className="text-white\/70\s+hover:text-white\s+text-2xl">\s*←\s*<\/button>/g,
    replacement: botonDorado,
    descripcion: 'Botón ← simple con router.push',
  },
  // Patrón 2: <button onClick={() => router.push("/dashboard")} className="text-white/70 hover:text-white text-2xl">←</button> (con espacios variables)
  {
    regex: /<button\s+onClick=\{\(\)\s*=>\s*router\.push\(['"]\/dashboard['"]\)\}[^>]*>\s*←\s*<\/button>/g,
    replacement: botonDorado,
    descripcion: 'Botón ← con router.push (genérico)',
  },
];

let totalModificados = 0;
let totalSinCambios = 0;
let totalErrores = 0;

console.log('🚀 Script: Agregar botón dorado "← Dashboard" a páginas pendientes\n');

paginas.forEach((ruta) => {
  const fullPath = path.join(process.cwd(), ruta);
  
  console.log(`📄 Procesando: ${ruta}`);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`   ⚠️  Archivo no existe, saltando...\n`);
    totalErrores++;
    return;
  }
  
  // Hacer backup
  const backupPath = fullPath + '.backup';
  fs.copyFileSync(fullPath, backupPath);
  console.log(`   💾 Backup creado: ${ruta}.backup`);
  
  let contenido = fs.readFileSync(fullPath, 'utf8');
  let modificado = false;
  
  // Intentar cada patrón
  for (const patron of patrones) {
    if (patron.regex.test(contenido)) {
      contenido = contenido.replace(patron.regex, patron.replacement);
      console.log(`   ✅ Reemplazado: ${patron.descripcion}`);
      modificado = true;
      break;
    }
  }
  
  // Si no se encontró patrón, buscar si ya tiene el botón dorado
  if (!modificado) {
    if (contenido.includes('← Dashboard') && contenido.includes('bg-[#DAA520]')) {
      console.log(`   ⏭️  Ya tiene el botón dorado, saltando...`);
      totalSinCambios++;
    } else {
      console.log(`   ❌ No se encontró botón ← simple. Revisar manualmente.`);
      totalErrores++;
    }
  } else {
    // Agregar import de Link si no existe
    if (!contenido.includes("import Link from \"next/link\"") && !contenido.includes("import Link from 'next/link'")) {
      // Buscar el primer import
      const primerImport = contenido.match(/^import\s+/m);
      if (primerImport) {
        const pos = primerImport.index;
        contenido = contenido.slice(0, pos) + 'import Link from "next/link";\n' + contenido.slice(pos);
        console.log(`   📦 Agregado: import Link from "next/link"`);
      }
    }
    
    fs.writeFileSync(fullPath, contenido, 'utf8');
    console.log(`   ✏️  Archivo modificado y guardado`);
    totalModificados++;
  }
  
  console.log('');
});

console.log('='.repeat(60));
console.log('📊 Resumen:');
console.log(`   ✅ Modificados: ${totalModificados}`);
console.log(`   ⏭️  Sin cambios (ya tenían botón): ${totalSinCambios}`);
console.log(`   ❌ Errores/Revisar manualmente: ${totalErrores}`);
console.log('='.repeat(60));

if (totalModificados > 0) {
  console.log('\n💡 Siguiente paso:');
  console.log('   1. Verifica los archivos modificados');
  console.log('   2. Ejecuta: npm run build');
  console.log('   3. Si todo OK: git add . && git commit && git push');
  console.log('\n🔄 Para revertir cambios:');
  console.log('   Los backups están en *.backup de cada archivo');
}
import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const plantillas = [
  // ========== ACCIÓN DE TUTELA ==========
  {
    id: "tutela-001",
    tipo: "tutela",
    nombre: "Acción de Tutela Estándar",
    descripcion: "Plantilla base para acción de tutela por vulneración de derechos fundamentales",
    area: "constitucional",
    campos_requeridos: "accionante,accionado,derecho_vulnerado,hechos",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL**
**[CIUDAD]**

**Referencia:** Acción de Tutela
**Accionante:** [NOMBRE COMPLETO], identificado con c.c. No. [NÚMERO]
**Accionado:** [ENTIDAD/PERSONA]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]** expedida en [LUGAR], en ejercicio del derecho constitucional de acción de tutela consagrado en el artículo 86 de la Constitución Política y regulado por el Decreto 2591 de 1991, acudo ante su despacho para interponer **ACCIÓN DE TUTELA** en contra de **[ACCIONADO]**, con el fin de que se protejan mis derechos fundamentales a **[DERECHO VULNERADO]**, los cuales han sido vulnerados por la entidad accionada, con base en los siguientes:

## HECHOS

1. [Describir hecho 1 con fecha y detalles]
2. [Describir hecho 2]
3. [Describir hecho 3]
4. [Continuar con los hechos relevantes]

## DERECHOS VULNERADOS

Considero que la entidad accionada ha vulnerado mis derechos fundamentales a:
- **[DERECHO 1]** (artículo [NÚMERO] de la Constitución Política)
- **[DERECHO 2]** (artículo [NÚMERO] de la Constitución Política)

## PRETENSIONES

Con base en lo expuesto, solicito al Señor Juez Constitucional:

**PRIMERA:** Ordenar a **[ACCIONADO]** la protección inmediata de mis derechos fundamentales a [DERECHOS].

**SEGUNDA:** Ordenar a **[ACCIONADO]** que en el término de 48 horas proceda a [ACCIÓN ESPECÍFICA].

**TERCERA:** Decretar las pruebas que considere pertinentes.

## FUNDAMENTOS DE DERECHO

Invoco como fundamentos de derecho:
- Artículo 86 de la Constitución Política
- Decreto 2591 de 1991
- [Normas aplicables al caso]

## ANEXOS

1. [Documento 1]
2. [Documento 2]
3. Copia de mi cédula de ciudadanía

## NOTIFICACIONES

Recibiré notificaciones en:
- **Dirección:** [DIRECCIÓN COMPLETA]
- **Teléfono:** [TELÉFONO]
- **Correo electrónico:** [EMAIL]

El accionado será notificado en:
- **Dirección:** [DIRECCIÓN DEL ACCIONADO]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO] de [LUGAR]`,
  },

  // ========== DEMANDA ORDINARIA ==========
  {
    id: "demanda-001",
    tipo: "demanda",
    nombre: "Demanda Ordinaria Laboral",
    descripcion: "Plantilla para demanda ordinaria en proceso laboral",
    area: "laboral",
    campos_requeridos: "demandante,demandado,juzgado,pretensiones",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] LABORAL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda Ordinaria Laboral
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE EMPLEADOR/EMPRESA]
**Radicado:** [NÚMERO DE RADICADO]

**[NOMBRE COMPLETO DEL DEMANDANTE]**, mayor de edad, identificado con la cédula de ciudadanía No. **[NÚMERO]** expedida en [LUGAR], actuando en nombre propio y asistido por el apoderado judicial [NOMBRE APODERADO], identificado con la T.P. No. [NÚMERO] del C.S. de la Judicatura, por medio del presente escrito acudo ante su despacho para presentar **DEMANDA ORDINARIA LABORAL** en contra de **[NOMBRE DEL DEMANDADO]**, con el fin de que se condene al pago de las prestaciones sociales y salarios adeudados, con base en los siguientes:

## HECHOS

1. El demandante prestó sus servicios personales para el demandado desde el [FECHA INICIO] hasta el [FECHA FIN], desempeñando el cargo de [CARGO].

2. Durante la vigencia del contrato de trabajo, el demandante devengó un salario mensual de [SALARIO], el cual fue pagado de manera [regular/irregular].

3. El demandado dio por terminado el contrato de trabajo el [FECHA], sin justa causa y sin el pago de las prestaciones sociales correspondientes.

4. A la fecha de presentación de esta demanda, el demandado adeuda al demandante los siguientes conceptos:
   - Cesantías: $[MONTO]
   - Intereses de cesantías: $[MONTO]
   - Prima de servicios: $[MONTO]
   - Vacaciones: $[MONTO]
   - Salarios pendientes: $[MONTO]

## PRETENSIONES

Con base en los hechos expuestos, solicito al Señor Juez:

**PRIMERA:** Declarar que existió un contrato de trabajo entre el demandante y el demandado desde el [FECHA INICIO] hasta el [FECHA FIN].

**SEGUNDA:** Condenar al demandado al pago de las prestaciones sociales adeudadas, así:
- Cesantías: $[MONTO]
- Intereses de cesantías: $[MONTO]
- Prima de servicios: $[MONTO]
- Vacaciones: $[MONTO]
- Salarios pendientes: $[MONTO]
- **TOTAL: $[TOTAL]**

**TERCERA:** Condenar al demandado al pago de intereses moratorios sobre las sumas adeudadas, conforme al artículo 65 del Código Sustantivo del Trabajo.

**CUARTA:** Condenar al demandado al pago de las costas del proceso.

## FUNDAMENTOS DE DERECHO

- Artículos 22, 23, 24 del Código Sustantivo del Trabajo
- Artículos 99, 100, 101, 102 del Código Sustantivo del Trabajo
- Artículo 65 del Código Sustantivo del Trabajo (sanción moratoria)
- Artículo 28 del Código Procesal del Trabajo

## PRUEBAS

Solicito se decreten y practiquen las siguientes pruebas:
1. **Documentales:** Contrato de trabajo, certificados de existencia y representación, extractos bancarios.
2. **Testimoniales:** Declaración de [NOMBRES DE TESTIGOS].
3. **Periciales:** Peritaje contable si fuere necesario.

## ANEXOS

1. Copia de la cédula de ciudadanía del demandante
2. Copia del contrato de trabajo
3. Certificados de existencia y representación del demandado
4. [Otros documentos]

## CUANTÍA

La cuantía de la presente demanda es de **$[TOTAL]**, por lo cual es competente este despacho.

## NOTIFICACIONES

Recibiré notificaciones en:
- **Dirección:** [DIRECCIÓN]
- **Teléfono:** [TELÉFONO]
- **Correo electrónico:** [EMAIL]

El demandado será notificado en:
- **Dirección:** [DIRECCIÓN DEL DEMANDADO]

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]

**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO] del C.S. de la Judicatura`,
  },

  // ========== PODER ==========
  {
    id: "poder-001",
    tipo: "poder",
    nombre: "Poder General para Apoderado Judicial",
    descripcion: "Plantilla de poder general para apoderar abogado en procesos judiciales",
    area: "procedimental",
    campos_requeridos: "poderdante,apoderado,proceso",
    contenido: `**PODER GENERAL**

Yo, **[NOMBRE COMPLETO DEL PODERDANTE]**, mayor de edad, identificado con la cédula de ciudadanía No. **[NÚMERO]** expedida en [LUGAR], en mi calidad de [CALIDAD: accionante/demandante/apoderado], por medio del presente documento confiero **PODER GENERAL, AMPLIO Y SUFICIENTE** al abogado **[NOMBRE DEL APODERADO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]** y portador de la Tarjeta Profesional No. **[NÚMERO]** del Consejo Superior de la Judicatura, para que en mi nombre y representación actúe en el proceso de la referencia.

## FACULTADES

El apoderado queda facultado para:

1. **Representarme** en todas las actuaciones del proceso de la referencia.
2. **Presentar escritos**, memoriales y recursos.
3. **Solicitar y recibir notificaciones**.
4. **Aportar pruebas** y solicitar su práctica.
5. **Interponer recursos** de reposición, apelación, queja, casación y revisión.
6. **Desistir** de la acción, del recurso o del proceso, cuando lo considere conveniente.
7. **Transigir** y conciliar en los términos que estime pertinentes.
8. **Recibir pagos** y otorgar recibos a satisfacción.
9. **Sustituir** el presente poder, total o parcialmente.
10. **Revoar** la sustitución que hubiere hecho.
11. Ejercer en general todas las facultades necesarias para la defensa de mis intereses.

## PROCESO DE LA REFERENCIA

- **Radicado:** [NÚMERO DE RADICADO]
- **Juzgado:** [JUZGADO COMPETENTE]
- **Tipo de proceso:** [TIPO DE PROCESO]
- **Parte contraria:** [NOMBRE DE LA PARTE CONTRARIA]

## VIGENCIA

El presente poder tendrá vigencia hasta tanto no sea revocado expresamente por el poderdante mediante comunicación escrita dirigida al apoderado y al despacho judicial correspondiente.

En constancia de lo anterior, firmo el presente documento en [CIUDAD], a los [DÍA] días del mes de [MES] de [AÑO].

**[NOMBRE COMPLETO DEL PODERDANTE]**
C.C. No. [NÚMERO] de [LUGAR]

**Acepto el poder:**

**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO] del C.S. de la Judicatura`,
  },

  // ========== DERECHO DE PETICIÓN ==========
  {
    id: "peticion-001",
    tipo: "derecho_peticion",
    nombre: "Derecho de Petición General",
    descripcion: "Plantilla para derecho de petición conforme al artículo 23 de la Constitución",
    area: "constitucional",
    campos_requeridos: "peticionario,entidad,peticion",
    contenido: `**[CIUDAD], [FECHA]**

**Señores:**
**[NOMBRE DE LA ENTIDAD]**
**[DIRECCIÓN]**
**[CIUDAD]**

**Referencia:** Derecho de Petición - Artículo 23 de la Constitución Política
**Peticionario:** [NOMBRE COMPLETO]
**C.C. No.:** [NÚMERO]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]** expedida en [LUGAR], en ejercicio del derecho fundamental de petición consagrado en el artículo 23 de la Constitución Política de Colombia y regulado por la Ley 1755 de 2015, respetuosamente me dirijo a su despacho para solicitar:

## PETICIÓN

[Describir de manera clara, precisa y concreta la solicitud. Por ejemplo:]

Que se sirva proporcionar [INFORMACIÓN SOLICITADA] relacionada con [TEMA ESPECÍFICO], conforme a los siguientes:

## HECHOS

1. [Describir hecho 1 relevante para la petición]
2. [Describir hecho 2]
3. [Describir hecho 3]

## FUNDAMENTOS DE DERECHO

- Artículo 23 de la Constitución Política de Colombia
- Ley 1755 de 2015 (reglamentación del derecho de petición)
- [Otras normas aplicables]

## ANEXOS

1. [Documento soporte 1]
2. [Documento soporte 2]

## NOTIFICACIONES

Recibiré respuesta y notificaciones en:

- **Dirección:** [DIRECCIÓN COMPLETA]
- **Teléfono:** [TELÉFONO]
- **Correo electrónico:** [EMAIL]

Agradezco de antemano la atención prestada a la presente petición y quedo atento a su pronta respuesta dentro de los términos legales establecidos.

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO] de [LUGAR]
Teléfono: [TELÉFONO]
Correo: [EMAIL]`,
  },

  // ========== RECURSO DE REPOSICIÓN ==========
  {
    id: "recurso-001",
    tipo: "recurso",
    nombre: "Recurso de Reposición",
    descripcion: "Plantilla para recurso de reposición contra providencias judiciales",
    area: "procedimental",
    campos_requeridos: "recurrente,auto_recurre,razones",
    contenido: `**SEÑOR**
**[JUEZ O MAGISTRADO]**
**[DESPACHO JUDICIAL]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Recurso de Reposición
**Radicado:** [NÚMERO DE RADICADO]
**Recurre:** [NOMBRE COMPLETO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, actuando en calidad de [CALIDAD PROCESAL] dentro del proceso de la referencia, por medio del presente escrito y dentro del término legal establecido, interpongo **RECURSO DE REPOSICIÓN** contra el [AUTO/AUTO DE FECHA] proferido por su despacho el [FECHA DEL AUTO], con el fin de que sea revocado y se tome la decisión que solicito, con base en los siguientes:

## MOTIVOS DE INCONFORMIDAD

Considero que el auto recurrido debe ser revocado por las siguientes razones:

**PRIMERA:** [Exponer la primera razón de inconformidad con argumentos de hecho y de derecho]

**SEGUNDA:** [Exponer la segunda razón]

**TERCERA:** [Exponer la tercera razón]

## PRETENSIONES DEL RECURSO

Con base en lo expuesto, solicito al Señor [JUEZ/MAGISTRADO]:

**PRIMERA:** Tener por interpuesto en tiempo y forma el presente recurso de reposición.

**SEGUNDA:** Revocar el auto de [FECHA] proferido dentro del proceso de la referencia.

**TERCERA:** En su lugar, adoptar la siguiente decisión: [DESCRIBIR LA DECISIÓN SOLICITADA].

**CUARTA:** Decretar las pruebas que considere pertinentes para resolver el recurso.

## FUNDAMENTOS DE DERECHO

- Artículo 31 de la Constitución Política (doble instancia)
- Artículo 309 del Código General del Proceso
- [Normas específicas aplicables al caso]

## PRUEBAS

Solicito se tengan en cuenta las siguientes pruebas:
1. [Prueba 1]
2. [Prueba 2]

## ANEXOS

1. [Documentos soporte]

## NOTIFICACIONES

Recibiré notificaciones en:
- **Dirección:** [DIRECCIÓN]
- **Teléfono:** [TELÉFONO]
- **Correo electrónico:** [EMAIL]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]
[T.P. No. si es apoderado]`,
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de plantillas de documentos...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const p of plantillas) {
    try {
      const check = await db.execute({
        sql: "SELECT id FROM plantillas WHERE id = ?",
        args: [p.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${p.nombre} - Ya existe`);
        existentes++;
        continue;
      }

      await db.execute({
        sql: `INSERT INTO plantillas (id, tipo, nombre, descripcion, contenido, campos_requeridos, area) 
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [p.id, p.tipo, p.nombre, p.descripcion, p.contenido, p.campos_requeridos, p.area],
      });
      insertados++;
      console.log(`✅ ${p.nombre} (${p.tipo})`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${p.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM plantillas");
  console.log(`\n📋 Total de plantillas en la base: ${result.rows[0].total}`);

  const porTipo = await db.execute("SELECT tipo, COUNT(*) as cantidad FROM plantillas GROUP BY tipo");
  console.log("\n📊 Plantillas por tipo:");
  for (const row of porTipo.rows) {
    console.log(`   - ${row.tipo}: ${row.cantidad}`);
  }

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});
import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const plantillas = [
  // ========== CONSTITUCIONAL ==========
  {
    id: "const-001",
    tipo: "tutela",
    nombre: "Tutela contra EPS por negación de servicios de salud",
    descripcion: "Acción de tutela cuando una EPS niega, demora o suspende servicios médicos, medicamentos o tratamientos",
    area: "constitucional",
    campos_requeridos: "accionante,eps,derecho_vulnerado,tratamiento_negado",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL**
**[CIUDAD]**

**Referencia:** Acción de Tutela - Negación de servicios de salud
**Accionante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Accionada:** [NOMBRE DE LA EPS]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en ejercicio del derecho de acción de tutela (art. 86 C.P. y Decreto 2591 de 1991), interpongo tutela contra **[NOMBRE DE LA EPS]** por la vulneración de mis derechos fundamentales a la **salud, vida digna e integridad personal**, con base en los siguientes:

## HECHOS

1. Me encuentro afiliado a la EPS [NOMBRE] bajo el régimen [contributivo/subsidiado] con número de afiliación [NÚMERO].

2. Padezco la enfermedad de [DIAGNÓSTICO], diagnosticada el [FECHA] por el Dr. [NOMBRE], según historia clínica adjunta.

3. El médico tratante ordenó el tratamiento/medicamento/procedimiento [DESCRIPCIÓN], necesario para mi salud y vida.

4. La EPS [NOMBRE] negó/demora/suspendió dicho tratamiento mediante [RESOLUCIÓN/COMUNICACIÓN] del [FECHA], con la justificación de [MOTIVO].

5. Esta negativa pone en grave riesgo mi salud, integridad personal y, en algunos casos, mi vida.

## DERECHOS VULNERADOS

- **Derecho a la salud** (art. 49 C.P., Ley 100 de 1993, Ley Estatutaria 1751 de 2015)
- **Derecho a la vida en condiciones dignas** (art. 11 C.P.)
- **Derecho a la seguridad social** (art. 48 C.P.)
- **Derecho a la integridad personal** (art. 12 C.P.)

## PRETENSIONES

**PRIMERA:** Ordenar a [NOMBRE DE LA EPS] que en el término de 48 horas autorice y garantice la prestación del tratamiento/medicamento/procedimiento [DESCRIPCIÓN].

**SEGUNDA:** Ordenar a [NOMBRE DE LA EPS] que se abstenga de negar, demorar o suspender los servicios de salud ordenados por el médico tratante.

**TERCERA:** Ordenar la continuidad del tratamiento mientras dure la enfermedad.

## FUNDAMENTOS DE DERECHO

- Artículos 11, 12, 48 y 49 de la Constitución Política
- Ley Estatutaria 1751 de 2015 (derecho fundamental a la salud)
- Ley 100 de 1993 (Sistema General de Seguridad Social en Salud)
- Decreto 780 de 2016 (Decreto Único Reglamentario del Sector Salud)
- Sentencia T-760 de 2008 (Corte Constitucional)

## ANEXOS

1. Copia de cédula de ciudadanía
2. Historia clínica completa
3. Orden médica del tratamiento/medicamento
4. Resolución o comunicación de negativa de la EPS
5. Documentos médicos adicionales

## NOTIFICACIONES

- **Accionante:** [DIRECCIÓN], Tel: [TELÉFONO], Email: [EMAIL]
- **Accionada:** [DIRECCIÓN DE LA EPS]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "const-002",
    tipo: "tutela",
    nombre: "Tutela por violación al derecho de petición",
    descripcion: "Cuando una entidad pública no responde un derecho de petición dentro de los términos legales",
    area: "constitucional",
    campos_requeridos: "accionante,entidad,peticion_previa,fecha_radicacion",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL**
**[CIUDAD]**

**Referencia:** Acción de Tutela - Violación al derecho de petición
**Accionante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Accionada:** [NOMBRE DE LA ENTIDAD PÚBLICA]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, interpongo acción de tutela contra **[NOMBRE DE LA ENTIDAD]** por la vulneración de mi derecho fundamental de petición (art. 23 C.P.), con base en los siguientes:

## HECHOS

1. El día [FECHA DE RADICACIÓN] radicé derecho de petición ante [NOMBRE DE LA ENTIDAD] bajo el radicado No. [NÚMERO], solicitando [DESCRIPCIÓN DE LA SOLICITUD].

2. Han transcurrido más de [15/30] días hábiles desde la radicación sin que la entidad haya dado respuesta de fondo a mi petición.

3. La entidad [NO RESPONDIÓ / RESPONDIÓ DE MANERA EVASIVA / RESPONDIÓ FUERA DE TÉRMINO].

4. Esta omisión vulnera mi derecho fundamental de petición consagrado en el artículo 23 de la Constitución Política.

## DERECHOS VULNERADOS

- **Derecho fundamental de petición** (art. 23 C.P., Ley 1755 de 2015)

## PRETENSIONES

**PRIMERA:** Ordenar a [NOMBRE DE LA ENTIDAD] que en el término de 48 horas dé respuesta de fondo, clara, precisa y congruente al derecho de petición radicado el [FECHA] bajo el radicado No. [NÚMERO].

**SEGUNDA:** Ordenar que la respuesta sea completa y resuelva todas las solicitudes formuladas.

## FUNDAMENTOS DE DERECHO

- Artículo 23 de la Constitución Política
- Ley 1755 de 2015 (reglamentación del derecho de petición)
- Sentencia T-034 de 2019 (Corte Constitucional)

## ANEXOS

1. Copia de cédula
2. Copia del derecho de petición radicado
3. Comprobante de radicación
4. [Otros documentos]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "const-003",
    tipo: "tutela",
    nombre: "Tutela por derecho a la educación",
    descripcion: "Cuando se vulnera el derecho a la educación, especialmente en casos de FOMAG o universidades públicas",
    area: "constitucional",
    campos_requeridos: "accionante,entidad_educativa,derecho_vulnerado",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL**
**[CIUDAD]**

**Referencia:** Acción de Tutela - Derecho a la educación
**Accionante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Accionada:** [SECRETARÍA DE EDUCACIÓN / UNIVERSIDAD / MEN]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, interpongo acción de tutela contra **[NOMBRE DE LA ENTIDAD]** por la vulneración de mi derecho fundamental a la educación, con base en los siguientes:

## HECHOS

1. Soy [docente vinculado/estudiante] de [INSTITUCIÓN EDUCATIVA / UNIVERSIDAD], según [certificado/acta] adjunto.

2. [DESCRIBIR LA SITUACIÓN: no me han pagado salarios, me negaron matrícula, no me reconocen antigüedad, etc.]

3. Esta situación vulnera mi derecho fundamental a la educación y, en algunos casos, mi mínimo vital.

## DERECHOS VULNERADOS

- **Derecho a la educación** (art. 67 C.P.)
- **Derecho al trabajo** (art. 25 C.P., cuando aplica)
- **Derecho al mínimo vital** (art. 1 C.P.)

## PRETENSIONES

**PRIMERA:** Ordenar a [NOMBRE DE LA ENTIDAD] la protección inmediata de mi derecho a la educación.

**SEGUNDA:** Ordenar [ACCIÓN ESPECÍFICA: pago de salarios, reconocimiento de derechos, matrícula, etc.].

## FUNDAMENTOS DE DERECHO

- Artículos 67, 25 y 53 de la Constitución Política
- Ley 115 de 1994 (Ley General de Educación)
- Estatuto Docente (Decreto 1278 de 2002)
- Sentencias T-406 de 1992, T-509 de 2007

## ANEXOS

1. Copia de cédula
2. Certificados laborales/académicos
3. [Documentos soporte]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "const-004",
    tipo: "tutela",
    nombre: "Tutela por derechos de los niños, niñas y adolescentes",
    descripcion: "Protección de derechos fundamentales de menores: salud, educación, alimentación, protección",
    area: "constitucional",
    campos_requeridos: "menor,representante,entidad,derecho_vulnerado",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL**
**[CIUDAD]**

**Referencia:** Acción de Tutela - Derechos de niños, niñas y adolescentes
**Accionante:** [NOMBRE DEL MENOR], representado por [NOMBRE DEL REPRESENTANTE]
**Accionada:** [NOMBRE DE LA ENTIDAD]

Yo, **[NOMBRE DEL REPRESENTANTE]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, actuando en calidad de [padre/madre/tutor] del menor **[NOMBRE DEL MENOR]**, identificado con T.I. No. [NÚMERO], interpongo acción de tutela para proteger los derechos fundamentales del menor, con base en los siguientes:

## HECHOS

1. El menor [NOMBRE] tiene [EDAD] años y padece [SITUACIÓN/ENFERMEDAD/CONDICIÓN].

2. [DESCRIBIR LA SITUACIÓN QUE VULNERA SUS DERECHOS]

3. Esta situación afecta directamente los derechos fundamentales del menor.

## DERECHOS VULNERADOS

- **Derechos prevalentes de los niños** (art. 44 C.P.)
- **Derecho a la salud** (art. 49 C.P.)
- **Derecho a la educación** (art. 67 C.P.)
- **Derecho a la alimentación** (art. 44 C.P.)
- **Derecho a la protección integral** (art. 44 C.P., Ley 1098 de 2006)

## PRETENSIONES

**PRIMERA:** Ordenar la protección inmediata de los derechos fundamentales del menor [NOMBRE].

**SEGUNDA:** Ordenar a [ENTIDAD] [ACCIÓN ESPECÍFICA].

## FUNDAMENTOS DE DERECHO

- Artículo 44 de la Constitución Política
- Ley 1098 de 2006 (Código de Infancia y Adolescencia)
- Convención sobre los Derechos del Niño
- Sentencia T-510 de 1992 (doctrina de protección integral)

## ANEXOS

1. Registro civil de nacimiento del menor
2. Documentos médicos/escolares
3. [Documentos soporte]

Atentamente,

**[NOMBRE DEL REPRESENTANTE]**
C.C. No. [NÚMERO]
En calidad de representante legal del menor [NOMBRE DEL MENOR]`,
  },

  {
    id: "const-005",
    tipo: "tutela",
    nombre: "Acción de Cumplimiento",
    descripcion: "Para exigir el cumplimiento de una ley o acto administrativo por parte de una autoridad",
    area: "constitucional",
    campos_requeridos: "accionante,autoridad,norma_incumplida",
    contenido: `**SEÑOR**
**JUEZ [CIVIL/ADMINISTRATIVO] DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Acción de Cumplimiento
**Accionante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Autoridad demandada:** [NOMBRE DE LA AUTORIDAD]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en ejercicio de la Acción de Cumplimiento consagrada en el artículo 87 de la Constitución Política y regulada por la Ley 393 de 1997, acudo ante su despacho para solicitar se ordene el cumplimiento de [LEY/ACTO ADMINISTRATIVO], con base en los siguientes:

## HECHOS

1. Existe la norma [NORMA] que establece la obligación de [DESCRIPCIÓN DE LA OBLIGACIÓN].

2. La autoridad [NOMBRE] tiene el deber legal de cumplir dicha norma.

3. A la fecha, la autoridad no ha dado cumplimiento a la norma, pese a haber transcurrido el tiempo razonable.

## PRETENSIONES

**PRIMERA:** Ordenar a [AUTORIDAD] el cumplimiento de [NORMA] en el término que su despacho señale.

**SEGUNDA:** Declarar el incumplimiento de la norma por parte de la autoridad.

## FUNDAMENTOS DE DERECHO

- Artículo 87 de la Constitución Política
- Ley 393 de 1997
- Decreto 2591 de 1991

## ANEXOS

1. Copia de la norma cuyo cumplimiento se solicita
2. Evidencia del incumplimiento
3. Copia de cédula

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  // ========== ADMINISTRATIVO ==========
  {
    id: "adm-001",
    tipo: "derecho_peticion",
    nombre: "Derecho de Petición - Solicitud de información",
    descripcion: "Para solicitar información específica a una entidad pública",
    area: "administrativo",
    campos_requeridos: "peticionario,entidad,informacion_solicitada",
    contenido: `**[CIUDAD], [FECHA]**

**Señores:**
**[NOMBRE DE LA ENTIDAD PÚBLICA]**
**[DIRECCIÓN]**
**[CIUDAD]**

**Referencia:** Derecho de Petición - Solicitud de información (art. 23 C.P., Ley 1755 de 2015)
**Peticionario:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en ejercicio del derecho fundamental de petición, solicito respetuosamente se me proporcione la siguiente información:

## INFORMACIÓN SOLICITADA

1. [Describir con precisión la información solicitada]
2. [Segundo ítem de información]
3. [Tercer ítem de información]

## FUNDAMENTOS

- Artículo 23 de la Constitución Política
- Artículo 5 y 21 de la Ley 1755 de 2015
- Artículo 13 de la Ley 1712 de 2014 (Transparencia y derecho de acceso a la información pública)

## TÉRMINO LEGAL

Conforme al artículo 14 de la Ley 1755 de 2015, la entidad debe responder dentro de los **quince (15) días hábiles** siguientes a la recepción de esta petición.

## NOTIFICACIONES

- **Dirección:** [DIRECCIÓN]
- **Teléfono:** [TELÉFONO]
- **Correo electrónico:** [EMAIL]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "adm-002",
    tipo: "derecho_peticion",
    nombre: "Derecho de Petición - Solicitud de copias de documentos",
    descripcion: "Para solicitar copias de documentos en poder de una entidad pública",
    area: "administrativo",
    campos_requeridos: "peticionario,entidad,documentos_solicitados",
    contenido: `**[CIUDAD], [FECHA]**

**Señores:**
**[NOMBRE DE LA ENTIDAD]**
**[DIRECCIÓN]**

**Referencia:** Derecho de Petición - Solicitud de copias de documentos
**Peticionario:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, solicito respetuosamente se me expidan copias [simples/auténticas] de los siguientes documentos:

## DOCUMENTOS SOLICITADOS

1. [Describir documento 1 con detalles: número, fecha, objeto]
2. [Describir documento 2]
3. [Describir documento 3]

## FINALIDAD

Las copias solicitadas son necesarias para [DESCRIBIR LA FINALIDAD: ejercicio del derecho de defensa, trámite administrativo, etc.].

## FUNDAMENTOS

- Artículo 23 de la Constitución Política
- Ley 1755 de 2015
- Ley 1712 de 2014 (Transparencia)

## NOTIFICACIONES

- **Correo electrónico:** [EMAIL]
- **Dirección:** [DIRECCIÓN]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "adm-003",
    tipo: "recurso",
    nombre: "Recurso de Apelación",
    descripcion: "Recurso de apelación contra providencias de primera instancia",
    area: "administrativo",
    campos_requeridos: "recurrente,auto_recurre,razones",
    contenido: `**SEÑOR**
**[JUEZ O FUNCIONARIO QUE PROFIRIÓ EL AUTO]**
**[DESPACHO]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Recurso de Apelación
**Radicado:** [NÚMERO]
**Recurre:** [NOMBRE COMPLETO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, actuando en calidad de [CALIDAD PROCESAL], dentro del término legal, interpongo **RECURSO DE APELACIÓN** contra el [AUTO/SENTENCIA] de [FECHA], con base en los siguientes:

## MOTIVOS DE APELACIÓN

**PRIMERO:** [Primer motivo con argumentos de hecho y de derecho]

**SEGUNDO:** [Segundo motivo]

**TERCERO:** [Tercer motivo]

## PRETENSIONES

**PRIMERA:** Tener por interpuesto el recurso en tiempo y forma.

**SEGUNDA:** Conceder el recurso en el efecto [devolutivo/suspensivo].

**TERCERA:** Elevar el expediente al superior jerárquico para que revoque la decisión recurrida.

## FUNDAMENTOS DE DERECHO

- Artículo 31 de la Constitución Política
- [Normas del código aplicable según la jurisdicción]

## NOTIFICACIONES

- **Dirección:** [DIRECCIÓN]
- **Email:** [EMAIL]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "adm-004",
    tipo: "demanda",
    nombre: "Acción de Nulidad y Restablecimiento del Derecho",
    descripcion: "Contra actos administrativos que vulneran derechos particulares",
    area: "administrativo",
    campos_requeridos: "demandante,entidad,acto_demandado",
    contenido: `**SEÑOR**
**TRIBUNAL ADMINISTRATIVO DE [DEPARTAMENTO]**
**SECCIÓN [NÚMERO]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Acción de Nulidad y Restablecimiento del Derecho
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DE LA ENTIDAD PÚBLICA]
**Acto demandado:** [RESOLUCIÓN/ACTO] No. [NÚMERO] de [FECHA]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, por medio del apoderado judicial [NOMBRE], T.P. No. [NÚMERO], presento **ACCIÓN DE NULIDAD Y RESTABLECIMIENTO DEL DERECHO** contra el acto administrativo de la referencia, con base en los siguientes:

## HECHOS

1. [Hecho 1]
2. [Hecho 2]
3. [Hecho 3]

## PRETENSIONES

**PRIMERA:** Declarar la nulidad del [ACTO] No. [NÚMERO] de [FECHA] proferido por [ENTIDAD].

**SEGUNDA:** Como consecuencia de la nulidad, restablecer el derecho del demandante [DESCRIBIR].

**TERCERA:** Condenar a la demandada al pago de perjuicios materiales y morales.

## FUNDAMENTOS DE DERECHO

- Artículo 84 de la Constitución Política
- Artículos 138 y siguientes del CPACA (Ley 1437 de 2011)
- [Normas específicas]

## PRUEBAS

1. [Pruebas documentales]
2. [Pruebas testimoniales]
3. [Pruebas periciales]

Atentamente,

**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO]`,
  },

  {
    id: "adm-005",
    tipo: "demanda",
    nombre: "Acción de Reparación Directa",
    descripcion: "Para obtener reparación por daños causados por la administración pública",
    area: "administrativo",
    campos_requeridos: "demandante,entidad,daño_sufrido",
    contenido: `**SEÑOR**
**TRIBUNAL ADMINISTRATIVO DE [DEPARTAMENTO]**
**SECCIÓN [NÚMERO]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Acción de Reparación Directa
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DE LA ENTIDAD PÚBLICA]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, por medio de apoderado judicial, presento **ACCIÓN DE REPARACIÓN DIRECTA** contra [ENTIDAD], con base en los siguientes:

## HECHOS

1. [Describir el hecho dañoso]
2. [Describir el daño sufrido]
3. [Nexo causal entre la acción/omisión y el daño]

## DAÑOS SUFRIDOS

- **Daño emergente:** $[MONTO]
- **Lucro cesante:** $[MONTO]
- **Perjuicios morales:** $[MONTO]

## PRETENSIONES

**PRIMERA:** Declarar la responsabilidad patrimonial de [ENTIDAD].

**SEGUNDA:** Condenar al pago de $[TOTAL] por concepto de daños materiales y morales.

## FUNDAMENTOS DE DERECHO

- Artículo 90 de la Constitución Política
- Ley 270 de 1996
- [Jurisprudencia aplicable]

Atentamente,

**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO]`,
  },

  {
    id: "adm-006",
    tipo: "derecho_peticion",
    nombre: "Queja ante Procuraduría General de la Nación",
    descripcion: "Para presentar queja disciplinaria contra un servidor público",
    area: "administrativo",
    campos_requeridos: "quejoso,servidor_publico,hechos",
    contenido: `**[CIUDAD], [FECHA]**

**Señores:**
**PROCURADURÍA GENERAL DE LA NACIÓN**
**[DIRECCIÓN]**

**Referencia:** Queja disciplinaria
**Quejoso:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Servidor público quejado:** [NOMBRE Y CARGO]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento queja disciplinaria contra **[NOMBRE DEL SERVIDOR PÚBLICO]**, quien se desempeña como [CARGO] en [ENTIDAD], con base en los siguientes:

## HECHOS

1. [Describir hecho 1]
2. [Describir hecho 2]
3. [Describir hecho 3]

## FUNDAMENTOS

- Código General Disciplinario (Ley 1952 de 2019, modificada por Ley 2094 de 2021)
- Artículo 277 de la Constitución Política

## PRETENSIÓN

Solicito se abra investigación disciplinaria contra el servidor público mencionado.

## ANEXOS

1. Copia de cédula
2. Pruebas documentales
3. [Otros documentos]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  // ========== LABORAL ==========
  {
    id: "lab-002",
    tipo: "demanda",
    nombre: "Demanda por despido sin justa causa",
    descripcion: "Cuando el empleador termina el contrato sin justa causa y no paga indemnización",
    area: "laboral",
    campos_requeridos: "demandante,empleador,fecha_despido,salario",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] LABORAL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda por despido sin justa causa
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL EMPLEADOR/EMPRESA]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento demanda ordinaria laboral contra [EMPLEADOR] por despido sin justa causa, con base en los siguientes:

## HECHOS

1. Presté servicios para el demandado desde [FECHA INICIO] hasta [FECHA FIN], desempeñando el cargo de [CARGO].

2. Devengaba un salario mensual de $[SALARIO].

3. El demandado dio por terminado el contrato el [FECHA], sin justa causa y sin el pago de la indemnización correspondiente.

## PRETENSIONES

**PRIMERA:** Declarar la existencia del contrato de trabajo.

**SEGUNDA:** Condenar al pago de:
- Indemnización por despido sin justa causa (art. 64 CST)
- Cesantías e intereses
- Prima de servicios
- Vacaciones
- Salarios pendientes

**TOTAL APROXIMADO:** $[MONTO]

## FUNDAMENTOS DE DERECHO

- Artículos 22, 23, 24 del CST
- Artículos 64, 65 del CST (indemnización y sanción moratoria)
- Artículos 99, 100, 101, 102 del CST

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "lab-003",
    tipo: "demanda",
    nombre: "Demanda por acoso laboral",
    descripcion: "Cuando el trabajador sufre acoso laboral conforme a la Ley 1010 de 2006",
    area: "laboral",
    campos_requeridos: "demandante,acosador,empresa,hechos_acoso",
    contenido: `**SEÑOR**
**JUEZ LABORAL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda por acoso laboral (Ley 1010 de 2006)
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL ACOSADOR] y [NOMBRE DE LA EMPRESA]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento demanda por acoso laboral contra [ACOSADOR] y [EMPRESA], con base en los siguientes:

## HECHOS

1. Desde [FECHA] he sido víctima de conductas de acoso laboral por parte de [NOMBRE DEL ACOSADOR].

2. Las conductas incluyen: [DESCRIBIR: maltrato verbal, aislamiento, sobrecarga de trabajo, etc.]

3. Estas conductas han afectado mi salud física y mental, según certificados médicos adjuntos.

4. Agoté el procedimiento de conciliación ante el Comité de Convivencia Laboral el [FECHA], sin resultado positivo.

## PRETENSIONES

**PRIMERA:** Declarar la existencia de acoso laboral.

**SEGUNDA:** Condenar al acosador y a la empresa al pago de perjuicios materiales y morales.

**TERCERA:** Ordenar medidas de protección.

## FUNDAMENTOS DE DERECHO

- Ley 1010 de 2006 (acoso laboral)
- Decreto 1353 de 2013
- Artículos 1, 2, 3 de la Ley 1010 de 2006

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "lab-004",
    tipo: "demanda",
    nombre: "Demanda por accidente de trabajo o enfermedad laboral",
    descripcion: "Para obtener reconocimiento de prestaciones por accidente de trabajo o enfermedad laboral",
    area: "laboral",
    campos_requeridos: "demandante,arl,empresa,accidente_enfermedad",
    contenido: `**SEÑOR**
**JUEZ LABORAL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda por accidente de trabajo/enfermedad laboral
**Demandante:** [NOMBRE COMPLETO]
**Demandados:** [EMPRESA] y [ARL]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento demanda contra [EMPRESA] y [ARL] por accidente de trabajo/enfermedad laboral, con base en los siguientes:

## HECHOS

1. El [FECHA], mientras desempeñaba mis funciones como [CARGO] para [EMPRESA], sufrí [DESCRIBIR ACCIDENTE/ENFERMEDAD].

2. Fui atendido en [IPS/HOSPITAL], donde se diagnosticó [DIAGNÓSTICO].

3. La ARL [NOMBRE] [negó/retrasó] el reconocimiento de las prestaciones.

## PRETENSIONES

**PRIMERA:** Declarar el origen laboral del accidente/enfermedad.

**SEGUNDA:** Condenar al pago de:
- Incapacidades
- Indemnización por secuelas permanentes
- Perjuicios materiales y morales

## FUNDAMENTOS DE DERECHO

- Ley 100 de 1993
- Ley 1562 de 2012 (Sistema de Riesgos Laborales)
- Decreto 1295 de 1994

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "lab-005",
    tipo: "demanda",
    nombre: "Liquidación de prestaciones sociales",
    descripcion: "Para el reconocimiento y pago de prestaciones sociales no pagadas",
    area: "laboral",
    campos_requeridos: "demandante,empleador,periodo,salario",
    contenido: `**SEÑOR**
**JUEZ LABORAL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de prestaciones sociales
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL EMPLEADOR]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento demanda para el reconocimiento y pago de prestaciones sociales, con base en los siguientes:

## HECHOS

1. Presté servicios desde [FECHA INICIO] hasta [FECHA FIN].

2. Salario mensual: $[SALARIO].

3. El empleador no pagó las siguientes prestaciones:
   - Cesantías: $[MONTO]
   - Intereses de cesantías: $[MONTO]
   - Prima de servicios: $[MONTO]
   - Vacaciones: $[MONTO]

## PRETENSIONES

Condenar al pago de todas las prestaciones adeudadas más intereses moratorios (art. 65 CST).

**TOTAL:** $[MONTO]

## FUNDAMENTOS

- Artículos 99, 100, 101, 102 del CST
- Artículo 65 del CST (sanción moratoria)

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "lab-006",
    tipo: "poder",
    nombre: "Poder para proceso laboral",
    descripcion: "Poder especial para apoderar abogado en proceso laboral",
    area: "laboral",
    campos_requeridos: "poderdante,apoderado,proceso",
    contenido: `**PODER ESPECIAL - PROCESO LABORAL**

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en mi calidad de [demandante/demandado], confiero **PODER ESPECIAL** al abogado **[NOMBRE DEL APODERADO]**, T.P. No. [NÚMERO] del C.S. de la Judicatura, para que me represente en el proceso laboral de la referencia.

## FACULTADES ESPECIALES

1. Presentar la demanda/contestación
2. Interponer recursos
3. Conciliar y transigir
4. Desistir
5. Recibir pagos
6. Sustituir y revocar

## PROCESO

- **Radicado:** [NÚMERO]
- **Juzgado:** [JUZGADO]
- **Contraparte:** [NOMBRE]

**[NOMBRE DEL PODERDANTE]**
C.C. No. [NÚMERO]

**Acepto:**
**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO]`,
  },

  // ========== CIVIL ==========
  {
    id: "civ-001",
    tipo: "demanda",
    nombre: "Demanda ejecutiva",
    descripcion: "Para cobrar obligaciones claras, expresas y exigibles documentadas en título ejecutivo",
    area: "civil",
    campos_requeridos: "demandante,deudor,titulo_ejecutivo,valor",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] CIVIL DEL CIRCUITO/MUNICIPAL DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda ejecutiva
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL DEUDOR]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA EJECUTIVA** contra [DEUDOR], con base en los siguientes:

## TÍTULO EJECUTIVO

[DESCRIBIR EL TÍTULO: pagaré, letra de cambio, contrato, factura, etc.] de fecha [FECHA] por valor de $[MONTO].

## HECHOS

1. El demandado suscribió el título ejecutivo de la referencia.
2. La obligación es clara, expresa y exigible.
3. El demandado no ha pagado la obligación a pesar del requerimiento.

## PRETENSIONES

**PRIMERA:** Librar mandamiento de pago por la suma de $[MONTO] más intereses.

**SEGUNDA:** Decretar embargo y secuestro de bienes.

**TERCERA:** Condenar en costas.

## FUNDAMENTOS

- Artículos 422 y siguientes del CGP
- [Normas específicas según el título]

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "civ-002",
    tipo: "demanda",
    nombre: "Demanda de restitución de inmueble arrendado",
    descripcion: "Para recuperar un inmueble arrendado cuando el arrendatario no lo entrega",
    area: "civil",
    campos_requeridos: "arrendador,arrendatario,inmueble,causal",
    contenido: `**SEÑOR**
**JUEZ CIVIL MUNICIPAL DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de restitución de inmueble arrendado
**Demandante:** [NOMBRE DEL ARRENDADOR]
**Demandado:** [NOMBRE DEL ARRENDATARIO]

**[NOMBRE DEL ARRENDADOR]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA DE RESTITUCIÓN** del inmueble ubicado en [DIRECCIÓN], con base en los siguientes:

## HECHOS

1. Arrendé el inmueble ubicado en [DIRECCIÓN] al demandado mediante contrato de [FECHA].

2. Canon de arrendamiento: $[MONTO] mensual.

3. El demandado incumplió [NO PAGÓ CANONES / VENCIMIENTO DEL CONTRATO / OTRA CAUSAL].

4. El inmueble no ha sido restituido pese al requerimiento.

## PRETENSIONES

**PRIMERA:** Ordenar la restitución del inmueble.

**SEGUNDA:** Condenar al pago de cánones adeudados: $[MONTO].

**TERCERA:** Condenar en costas.

## FUNDAMENTOS

- Ley 820 de 2003 (régimen de arrendamiento de vivienda urbana)
- Código Civil (arts. 2001 y ss.)

Atentamente,

**[NOMBRE DEL ARRENDADOR]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "civ-003",
    tipo: "demanda",
    nombre: "Demanda de divorcio",
    descripcion: "Para solicitar el divorcio ante juez civil de familia",
    area: "civil",
    campos_requeridos: "demandante,conyuge,causal",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de divorcio
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL CÓNYUGE]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA DE DIVORCIO** con base en los siguientes:

## HECHOS

1. Contraje matrimonio con [NOMBRE DEL CÓNYUGE] el [FECHA], según registro civil adjunto.

2. De este matrimonio [hay/no hay] hijos [menores/mayores de edad].

3. [DESCRIBIR LA CAUSAL: separación de cuerpos por más de 2 años, mutuo consentimiento, causal específica, etc.]

## PRETENSIONES

**PRIMERA:** Decretar el divorcio del matrimonio.

**SEGUNDA:** [Si aplica: fijar cuota alimentaria, custodia, etc.]

**TERCERA:** Liquidar la sociedad conyugal.

## FUNDAMENTOS

- Artículo 42 de la Constitución Política
- Código Civil (arts. 154 y ss.)
- Código de Familia

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "civ-004",
    tipo: "demanda",
    nombre: "Demanda de alimentos",
    descripcion: "Para fijar cuota alimentaria a favor de hijos o parientes",
    area: "civil",
    campos_requeridos: "demandante,alimentante,beneficiario",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de alimentos
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL ALIMENTANTE]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en representación de [NOMBRE DEL BENEFICIARIO], presento **DEMANDA DE ALIMENTOS** con base en los siguientes:

## HECHOS

1. [NOMBRE DEL BENEFICIARIO] es [hijo/cónyuge/pariente] del demandado.

2. El demandado no ha cumplido con su obligación alimentaria.

3. Las necesidades del beneficiario incluyen: alimentación, salud, educación, vivienda.

## PRETENSIONES

**PRIMERA:** Fijar cuota alimentaria de $[MONTO] mensual.

**SEGUNDA:** Condenar al pago de alimentos retroactivos.

**TERCERA:** Decretar embargo de bienes si no cumple.

## FUNDAMENTOS

- Artículo 44 de la Constitución Política
- Código Civil (arts. 411 y ss.)
- Código de Infancia y Adolescencia

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "civ-005",
    tipo: "demanda",
    nombre: "Demanda de sucesión intestada",
    descripcion: "Para iniciar la sucesión de una persona que murió sin testamento",
    area: "civil",
    campos_requeridos: "peticionario,causante,herederos",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] CIVIL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de sucesión intestada
**Causante:** [NOMBRE DEL DIFUNTO]
**Peticionarios:** [NOMBRES DE LOS HEREDEROS]

**[NOMBRES DE LOS HEREDEROS]**, identificados con las cédulas de ciudadanía No. [NÚMEROS], presentamos **DEMANDA DE SUCESIÓN INTESTADA** del señor(a) [NOMBRE DEL CAUSANTE], quien falleció el [FECHA], con base en los siguientes:

## HECHOS

1. El causante falleció el [FECHA] en [CIUDAD].

2. No otorgó testamento.

3. Los herederos somos: [LISTAR HEREDEROS con parentesco].

4. El causante era propietario de los siguientes bienes: [LISTAR BIENES].

## PRETENSIONES

**PRIMERA:** Abrir la sucesión intestada.

**SEGUNDA:** Declarar herederos a los peticionarios.

**TERCERA:** Adjudicar los bienes.

## ANEXOS

1. Registro civil de defunción
2. Registros civiles de nacimiento de herederos
3. Registro civil de matrimonio (si aplica)
4. Certificados de tradición de bienes
5. Avalúos

Atentamente,

**[NOMBRES DE LOS HEREDEROS]**`,
  },

  // ========== PENAL ==========
  {
    id: "pen-001",
    tipo: "demanda",
    nombre: "Denuncia penal",
    descripcion: "Para poner en conocimiento de la Fiscalía un hecho que puede ser constitutivo de delito",
    area: "penal",
    campos_requeridos: "denunciante,denunciado,hecho_delictivo",
    contenido: `**SEÑORES**
**FISCALÍA GENERAL DE LA NACIÓN**
**[CIUDAD]**

**Referencia:** Denuncia penal
**Denunciante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Denunciado:** [NOMBRE DEL DENUNCIADO o "POR DETERMINAR"]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, por medio del presente escrito presento **DENUNCIA PENAL** contra [NOMBRE DEL DENUNCIADO o "PERSONA POR DETERMINAR"], por los hechos que a continuación relaciono:

## HECHOS

1. El día [FECHA], aproximadamente a las [HORA], en [LUGAR], ocurrieron los siguientes hechos: [DESCRIBIR DETALLADAMENTE].

2. [Continuar describiendo los hechos con todos los detalles relevantes].

3. Como consecuencia de estos hechos, sufrí [DESCRIBIR DAÑOS/PERJUICIOS].

## DELITO PRESUNTAMENTE COMETIDO

Considero que los hechos descritos pueden constituir el delito de [TIPO DE DELITO], tipificado en el artículo [NÚMERO] de la Ley 599 de 2000 (Código Penal).

## PRUEBAS

1. [Pruebas documentales]
2. [Pruebas testimoniales - nombres y datos de testigos]
3. [Pruebas físicas]
4. [Exámenes médicos si aplica]

## SOLICITUD

Solicito se adelanten las investigaciones necesarias para determinar la responsabilidad penal de los autores y partícipes.

## NOTIFICACIONES

- **Dirección:** [DIRECCIÓN]
- **Teléfono:** [TELÉFONO]
- **Email:** [EMAIL]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "pen-002",
    tipo: "poder",
    nombre: "Poder para proceso penal (víctima)",
    descripcion: "Poder para apoderar abogado en calidad de víctima en proceso penal",
    area: "penal",
    campos_requeridos: "poderdante,apoderado,proceso",
    contenido: `**PODER ESPECIAL - PROCESO PENAL (VÍCTIMA)**

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en mi calidad de **VÍCTIMA** dentro del proceso penal de la referencia, confiero **PODER ESPECIAL** al abogado **[NOMBRE DEL APODERADO]**, T.P. No. [NÚMERO] del C.S. de la Judicatura.

## PROCESO

- **Radicado:** [NÚMERO]
- **Fiscalía:** [NÚMERO DE FISCALÍA]
- **Delito:** [TIPO DE DELITO]
- **Indiciado:** [NOMBRE]

## FACULTADES

1. Representarme como víctima
2. Solicitar pruebas
3. Interponer recursos
4. Solicitar medidas de protección
5. Solicitar reparación integral
6. Conciliar en incidente de reparación

**[NOMBRE DEL PODERDANTE]**
C.C. No. [NÚMERO]

**Acepto:**
**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO]`,
  },

  {
    id: "pen-003",
    tipo: "recurso",
    nombre: "Recurso de apelación en proceso penal",
    descripcion: "Recurso de apelación contra decisiones en proceso penal",
    area: "penal",
    campos_requeridos: "recurrente,decision_recurre,razones",
    contenido: `**SEÑOR**
**[JUEZ DE CONOCIMIENTO/GARANTÍAS]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Recurso de apelación
**Radicado:** [NÚMERO]
**Recurre:** [NOMBRE COMPLETO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, actuando en calidad de [víctima/imputado/defensor], interpongo **RECURSO DE APELACIÓN** contra la [SENTENCIA/AUTO] de [FECHA], con base en los siguientes:

## MOTIVOS DE APELACIÓN

**PRIMERO:** [Primer motivo]

**SEGUNDO:** [Segundo motivo]

## PRETENSIONES

**PRIMERA:** Conceder el recurso de apelación.

**SEGUNDA:** Que el superior revoque/modifique la decisión.

## FUNDAMENTOS

- Artículo 31 de la Constitución Política
- Artículos 176 y ss. de la Ley 906 de 2004

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "pen-004",
    tipo: "demanda",
    nombre: "Querella penal",
    descripcion: "Para delitos querellables (injuria, calumnia, violencia intrafamiliar, etc.)",
    area: "penal",
    campos_requeridos: "querellante,querellado,delito",
    contenido: `**SEÑOR**
**FISCAL [NÚMERO] LOCAL DE [CIUDAD]**

**Referencia:** Querella penal
**Querellante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Querellado:** [NOMBRE DEL QUERELLADO]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **QUERELLA PENAL** contra [NOMBRE DEL QUERELLADO] por el delito de [DELITO], con base en los siguientes:

## HECHOS

1. [Describir los hechos]

## DELITO

[DESCRIBIR EL DELITO y su tipificación]

## PRETENSIONES

Solicito se adelanten las investigaciones y se ejerza acción penal.

## FUNDAMENTOS

- Ley 599 de 2000 (Código Penal)
- Ley 906 de 2004 (Código de Procedimiento Penal)

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  // ========== FAMILIA ==========
  {
    id: "fam-001",
    tipo: "demanda",
    nombre: "Demanda de divorcio de mutuo acuerdo",
    descripcion: "Cuando ambos cónyuges están de acuerdo con el divorcio",
    area: "familia",
    campos_requeridos: "cónyuges,hijos,acuerdo",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de divorcio de mutuo acuerdo
**Demandantes:** [NOMBRE CÓNYUGE 1] y [NOMBRE CÓNYUGE 2]

Los suscritos, **[NOMBRE CÓNYUGE 1]** y **[NOMBRE CÓNYUGE 2]**, identificados con las cédulas de ciudadanía No. [NÚMEROS], presentamos **DEMANDA DE DIVORCIO DE MUTUO ACUERDO**:

## HECHOS

1. Contrajimos matrimonio el [FECHA].
2. De este matrimonio [hay/no hay] hijos [menores/mayores].
3. Estamos de mutuo acuerdo en solicitar el divorcio.

## ACUERDO

1. **Custodia:** [DESCRIBIR]
2. **Cuota alimentaria:** [MONTO]
3. **Régimen de visitas:** [DESCRIBIR]
4. **Sociedad conyugal:** [Liquidada/por liquidar]

## PRETENSIONES

Decretar el divorcio de mutuo acuerdo y aprobar el acuerdo presentado.

## FUNDAMENTOS

- Artículo 154 del Código Civil
- Ley 25 de 1992

Atentamente,

**[NOMBRE CÓNYUGE 1]** - C.C. No. [NÚMERO]
**[NOMBRE CÓNYUGE 2]** - C.C. No. [NÚMERO]`,
  },

  {
    id: "fam-002",
    tipo: "demanda",
    nombre: "Demanda de custodia y cuidado personal",
    descripcion: "Para obtener la custodia de un menor",
    area: "familia",
    campos_requeridos: "demandante,menor,otro_progenitor",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de custodia y cuidado personal
**Demandante:** [NOMBRE COMPLETO]
**Menor:** [NOMBRE DEL MENOR]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en calidad de [padre/madre] del menor [NOMBRE DEL MENOR], presento **DEMANDA DE CUSTODIA Y CUIDADO PERSONAL**:

## HECHOS

1. Soy [padre/madre] del menor [NOMBRE], nacido el [FECHA].
2. [DESCRIBIR LA SITUACIÓN ACTUAL Y POR QUÉ SE SOLICITA LA CUSTODIA]

## PRETENSIONES

**PRIMERA:** Fijar la custodia y cuidado personal del menor a mi favor.

**SEGUNDA:** Fijar régimen de visitas para el otro progenitor.

**TERCERA:** Fijar cuota alimentaria.

## FUNDAMENTOS

- Artículo 44 de la Constitución Política
- Ley 1098 de 2006 (Código de Infancia y Adolescencia)
- Principio del interés superior del menor

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "fam-003",
    tipo: "demanda",
    nombre: "Demanda de cuota alimentaria",
    descripcion: "Para fijar cuota alimentaria a favor de hijos",
    area: "familia",
    campos_requeridos: "demandante,alimentante,menor",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de cuota alimentaria
**Demandante:** [NOMBRE DEL MENOR], representado por [NOMBRE DEL REPRESENTANTE]
**Demandado:** [NOMBRE DEL ALIMENTANTE]

En representación del menor [NOMBRE], presento **DEMANDA DE CUOTA ALIMENTARIA**:

## HECHOS

1. El menor es hijo del demandado.
2. El demandado no ha cumplido con su obligación alimentaria.
3. Las necesidades del menor incluyen: alimentación, salud, educación, vivienda.

## PRETENSIONES

Fijar cuota alimentaria de $[MONTO] mensual.

## FUNDAMENTOS

- Artículo 44 de la Constitución Política
- Código Civil (arts. 411 y ss.)

Atentamente,

**[NOMBRE DEL REPRESENTANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "fam-004",
    tipo: "demanda",
    nombre: "Demanda de filiación",
    descripcion: "Para que se declare judicialmente la paternidad/maternidad",
    area: "familia",
    campos_requeridos: "demandante,demandado,menor",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de filiación
**Demandante:** [NOMBRE COMPLETO]
**Demandado:** [NOMBRE DEL PRESUNTO PADRE/MADRE]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA DE FILIACIÓN**:

## HECHOS

1. [DESCRIBIR LOS HECHOS QUE SUSTENTAN LA FILIACIÓN]

## PRETENSIONES

**PRIMERA:** Declarar la filiación.

**SEGUNDA:** Ordenar prueba de ADN.

**TERCERA:** Fijar cuota alimentaria retroactiva.

## FUNDAMENTOS

- Artículo 42 de la Constitución Política
- Ley 721 de 2001

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "fam-005",
    tipo: "demanda",
    nombre: "Demanda de sucesión intestada familiar",
    descripcion: "Sucesión de un causante con herederos familiares",
    area: "familia",
    campos_requeridos: "herederos,causante,bienes",
    contenido: `**SEÑOR**
**JUEZ DE FAMILIA DE [CIUDAD]**
**E. S. D.**

**Referencia:** Sucesión intestada
**Causante:** [NOMBRE DEL DIFUNTO]

Los herederos del señor(a) [NOMBRE DEL CAUSANTE], fallecido(a) el [FECHA], presentamos **DEMANDA DE SUCESIÓN INTESTADA**:

## HECHOS

1. El causante falleció el [FECHA] sin testamento.
2. Los herederos somos: [LISTAR].
3. Los bienes son: [LISTAR].

## PRETENSIONES

Abrir la sucesión, declarar herederos y adjudicar bienes.

Atentamente,

**[NOMBRES DE LOS HEREDEROS]**`,
  },

  // ========== COMERCIAL ==========
  {
    id: "com-001",
    tipo: "demanda",
    nombre: "Demanda ejecutiva comercial",
    descripcion: "Para cobrar títulos valores comerciales (pagarés, letras, cheques)",
    area: "comercial",
    campos_requeridos: "demandante,deudor,titulo,valor",
    contenido: `**SEÑOR**
**JUEZ [NÚMERO] CIVIL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda ejecutiva comercial
**Demandante:** [NOMBRE]
**Demandado:** [NOMBRE DEL DEUDOR]

**[NOMBRE]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA EJECUTIVA** contra [DEUDOR] con base en el título valor de la referencia:

## TÍTULO VALOR

[Pagaré/Letra de cambio/Cheque] No. [NÚMERO] de fecha [FECHA] por valor de $[MONTO].

## HECHOS

1. El demandado suscribió el título valor.
2. La obligación es clara, expresa y exigible.
3. No ha sido pagada a pesar del requerimiento.

## PRETENSIONES

**PRIMERA:** Librar mandamiento de pago por $[MONTO] más intereses.

**SEGUNDA:** Decretar embargo.

## FUNDAMENTOS

- Código de Comercio (arts. 780 y ss.)
- CGP (arts. 422 y ss.)

Atentamente,

**[NOMBRE DEL DEMANDANTE]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "com-002",
    tipo: "poder",
    nombre: "Poder para proceso comercial",
    descripcion: "Poder para apoderar abogado en proceso comercial",
    area: "comercial",
    campos_requeridos: "poderdante,apoderado,proceso",
    contenido: `**PODER ESPECIAL - PROCESO COMERCIAL**

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, en mi calidad de [demandante/demandado], confiero **PODER ESPECIAL** al abogado **[NOMBRE DEL APODERADO]**, T.P. No. [NÚMERO].

## PROCESO

- **Radicado:** [NÚMERO]
- **Juzgado:** [JUZGADO]

## FACULTADES

1. Representarme en todas las actuaciones
2. Interponer recursos
3. Conciliar y transigir
4. Recibir pagos

**[NOMBRE DEL PODERDANTE]**
C.C. No. [NÚMERO]

**Acepto:**
**[NOMBRE DEL APODERADO]**
T.P. No. [NÚMERO]`,
  },

  {
    id: "com-003",
    tipo: "derecho_peticion",
    nombre: "Carta de cobro prejurídica",
    descripcion: "Último requerimiento de pago antes de iniciar proceso judicial",
    area: "comercial",
    campos_requeridos: "acreedor,deudor,obligacion,monto",
    contenido: `**[CIUDAD], [FECHA]**

**Señores:**
**[NOMBRE DEL DEUDOR]**
**[DIRECCIÓN]**

**Referencia:** Último requerimiento de pago - Cobro prejurídico
**Obligación:** [DESCRIPCIÓN DE LA OBLIGACIÓN]
**Monto adeudado:** $[MONTO]

De manera respetuosa, me dirijo a usted para requerirle el pago de la obligación descrita en la referencia, la cual se encuentra vencida desde el [FECHA DE VENCIMIENTO].

## DETALLE DE LA OBLIGACIÓN

- **Concepto:** [DESCRIPCIÓN]
- **Valor original:** $[MONTO]
- **Intereses:** $[MONTO]
- **Total adeudado:** $[TOTAL]

## TÉRMINO

Le concedo un término de **ocho (8) días** para realizar el pago total de la obligación. De no recibir respuesta, iniciaré las acciones legales correspondientes, lo cual generará costas e intereses adicionales a su cargo.

## DATOS PARA EL PAGO

- **Banco:** [BANCO]
- **Cuenta:** [NÚMERO]
- **A nombre de:** [NOMBRE]

Atentamente,

**[NOMBRE DEL ACREEDOR]**
C.C. No. [NÚMERO]
Tel: [TELÉFONO]`,
  },

  // ========== PROCEDIMENTAL ==========
  {
    id: "proc-002",
    tipo: "demanda",
    nombre: "Memorial de alegatos de conclusión",
    descripcion: "Escrito para presentar argumentos finales antes de la sentencia",
    area: "procedimental",
    campos_requeridos: "otorgante,proceso,argumentos",
    contenido: `**SEÑOR**
**[JUEZ O MAGISTRADO]**
**[DESPACHO]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Alegatos de conclusión
**Radicado:** [NÚMERO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, actuando en calidad de [CALIDAD PROCESAL], dentro del término legal, presento **ALEGATOS DE CONCLUSIÓN**:

## ARGUMENTOS DE HECHO

1. [Primer argumento de hecho]
2. [Segundo argumento de hecho]

## ARGUMENTOS DE DERECHO

1. [Primer argumento de derecho con normas y jurisprudencia]
2. [Segundo argumento de derecho]

## CONCLUSIONES

Con base en lo expuesto, solicito al Señor [JUEZ/MAGISTRADO] acceder a las pretensiones de [mi parte].

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "proc-003",
    tipo: "demanda",
    nombre: "Solicitud de pruebas",
    descripcion: "Para solicitar al juez que decrete pruebas en el proceso",
    area: "procedimental",
    campos_requeridos: "solicitante,proceso,pruebas",
    contenido: `**SEÑOR**
**[JUEZ O MAGISTRADO]**
**[DESPACHO]**
**[CIUDAD]**
**E. S. D.**

**Referencia:** Solicitud de pruebas
**Radicado:** [NÚMERO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, solicito respetuosamente se decreten las siguientes pruebas:

## PRUEBAS SOLICITADAS

1. **Documental:** [DESCRIBIR DOCUMENTO]
2. **Testimonial:** Declaración de [NOMBRE], identificado con c.c. No. [NÚMERO], quien reside en [DIRECCIÓN].
3. **Pericial:** [DESCRIBIR PERITAJE]
4. **Inspección judicial:** [DESCRIBIR]

## FUNDAMENTOS

- [Normas probatorias aplicables según el código de procedimiento]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "proc-004",
    tipo: "demanda",
    nombre: "Solicitud de copias y certificaciones",
    descripcion: "Para solicitar copias de actuaciones o certificaciones al juzgado",
    area: "procedimental",
    campos_requeridos: "solicitante,proceso,documentos",
    contenido: `**SEÑOR**
**[JUEZ O SECRETARIO]**
**[DESPACHO]**
**[CIUDAD]**

**Referencia:** Solicitud de copias
**Radicado:** [NÚMERO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, solicito respetuosamente se me expidan copias [simples/auténticas] de:

## DOCUMENTOS SOLICITADOS

1. [Describir documento 1]
2. [Describir documento 2]

## FINALIDAD

[DESCRIBIR LA FINALIDAD]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "proc-005",
    tipo: "demanda",
    nombre: "Conciliación extrajudicial",
    descripcion: "Solicitud de conciliación extrajudicial en centro de conciliación",
    area: "procedimental",
    campos_requeridos: "solicitante,contraparte,pretension",
    contenido: `**SOLICITUD DE CONCILIACIÓN EXTRAJUDICIAL**

**Señores:**
**[NOMBRE DEL CENTRO DE CONCILIACIÓN]**
**[CIUDAD]**

**Solicitante:** [NOMBRE COMPLETO], c.c. No. [NÚMERO]
**Convocado:** [NOMBRE DE LA CONTRAPARTE]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, solicito se cite a conciliación extrajudicial a [NOMBRE DE LA CONTRAPARTE], con el fin de llegar a un acuerdo sobre:

## PRETENSIÓN

[DESCRIBIR LA PRETENSIÓN DE MANERA CLARA]

## HECHOS

1. [Hecho 1]
2. [Hecho 2]
3. [Hecho 3]

## FUNDAMENTOS

- Ley 640 de 2001
- Ley 23 de 1991

## NOTIFICACIONES

- **Dirección:** [DIRECCIÓN]
- **Teléfono:** [TELÉFONO]
- **Email:** [EMAIL]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },

  {
    id: "proc-006",
    tipo: "demanda",
    nombre: "Memorial de traslado",
    descripcion: "Para solicitar el traslado de un proceso a otro despacho",
    area: "procedimental",
    campos_requeridos: "solicitante,proceso,razon_traslado",
    contenido: `**SEÑOR**
**[JUEZ ACTUAL]**
**[DESPACHO ACTUAL]**
**[CIUDAD]**

**Referencia:** Solicitud de traslado
**Radicado:** [NÚMERO]

**[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, solicito respetuosamente el traslado del proceso de la referencia al [JUZGADO/DESPACHO DESTINO], con base en los siguientes:

## MOTIVOS

1. [DESCRIBIR LOS MOTIVOS DEL TRASLADO: competencia, conexidad, etc.]

## FUNDAMENTOS

- [Normas de competencia aplicables]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]`,
  },
];

async function seed() {
  console.log("🌱 Iniciando seed masivo de plantillas...\n");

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

  const total = await db.execute("SELECT COUNT(*) as total FROM plantillas");
  console.log(`\n📋 Total de plantillas en la base: ${total.rows[0].total}`);

  const porTipo = await db.execute("SELECT tipo, COUNT(*) as cantidad FROM plantillas GROUP BY tipo ORDER BY cantidad DESC");
  console.log("\n📊 Plantillas por tipo:");
  for (const row of porTipo.rows) {
    console.log(`   - ${row.tipo}: ${row.cantidad}`);
  }

  const porArea = await db.execute("SELECT area, COUNT(*) as cantidad FROM plantillas GROUP BY area ORDER BY cantidad DESC");
  console.log("\n🗂️ Plantillas por área:");
  for (const row of porArea.rows) {
    console.log(`   - ${row.area}: ${row.cantidad}`);
  }

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});
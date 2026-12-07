import "dotenv/config";
import path from "path";
import { config } from "dotenv";
config({ path: path.resolve(process.cwd(), ".env.local") });

import { getDb } from "../src/lib/turso";
import { v4 as uuidv4 } from "uuid";

const plantillasCriticass = [
  // ACCIONES DE TUTELA
  {
    tipo: "tutela",
    nombre: "Tutela por derecho a la salud",
    descripcion: "Acción de tutela para proteger el derecho fundamental a la salud cuando una EPS o IPS niega o demora servicios médicos.",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL DE TURNO**
**[CIUDAD]**

**Referencia:** Acción de Tutela
**Derecho vulnerado:** Salud (Art. 49 C.P.)
**Accionante:** [NOMBRE_DEL_ACCIONANTE]
**Accionado:** [NOMBRE_DE_LA_EPS_O_IPS]

Yo, **[NOMBRE_DEL_ACCIONANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]** expedida en **[LUGAR_DE_EXPEDICIÓN]**, actuando en nombre propio, interpongo **ACCIÓN DE TUTELA** contra **[NOMBRE_DE_LA_EPS_O_IPS]**, con el fin de que se proteja mi derecho fundamental a la **SALUD**, con base en los siguientes:

### HECHOS

1. Me encuentro afiliado a **[NOMBRE_DE_LA_EPS]** desde **[FECHA_DE_AFILIACIÓN]**.
2. El día **[FECHA]**, el médico tratante ordenó **[TRATAMIENTO/MEDICAMENTO/CIRUGÍA]**.
3. La EPS ha negado/demorado la prestación del servicio argumentando **[RAZÓN_DE_LA_NEGACIÓN]**.
4. Esta situación afecta mi derecho a la salud y pone en riesgo mi **[VIDE/DIGNIDAD/INTEGRIDAD]**.

### FUNDAMENTOS DE DERECHO

- **Artículo 49 de la Constitución Política**: Derecho a la salud.
- **Ley 100 de 1993**: Sistema General de Seguridad Social en Salud.
- **Sentencia T-760 de 2008**: Unificación del plan de beneficios.

### PRETENSIÓN

Solicito se ordene a **[NOMBRE_DE_LA_EPS_O_IPS]** que en el término de **48 horas** proceda a **[AUTORIZAR/PROPORCIONAR/REALIZAR]** el **[TRATAMIENTO/MEDICAMENTO/CIRUGÍA]** ordenado por el médico tratante.

### ANEXOS

1. Copia de cédula de ciudadanía.
2. Historia clínica.
3. Orden médica.
4. Respuesta de la EPS (si existe).

Atentamente,

**[NOMBRE_DEL_ACCIONANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**
Teléfono: **[TELÉFONO]**
Dirección: **[DIRECCIÓN]**
Email: **[EMAIL]**`,
    area: "Constitucional",
    campos_requeridos: "NOMBRE_DEL_ACCIONANTE,NÚMERO_DE_CÉDULA,LUGAR_DE_EXPEDICIÓN,NOMBRE_DE_LA_EPS_O_IPS,FECHA_DE_AFILIACIÓN,FECHA,TRATAMIENTO/MEDICAMENTO/CIRUGÍA,RAZÓN_DE_LA_NEGACIÓN,CIUDAD,TELÉFONO,DIRECCIÓN,EMAIL",
  },
  {
    tipo: "tutela",
    nombre: "Tutela por derecho a la educación",
    descripcion: "Acción de tutela para proteger el derecho fundamental a la educación cuando una institución educativa niega el servicio o impone barreras de acceso.",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL DE TURNO**
**[CIUDAD]**

**Referencia:** Acción de Tutela
**Derecho vulnerado:** Educación (Art. 67 C.P.)
**Accionante:** [NOMBRE_DEL_ACCIONANTE]
**Accionado:** [NOMBRE_DE_LA_INSTITUCIÓN_EDUCATIVA]

Yo, **[NOMBRE_DEL_ACCIONANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, interpongo **ACCIÓN DE TUTELA** contra **[NOMBRE_DE_LA_INSTITUCIÓN_EDUCATIVA]**, para proteger mi derecho fundamental a la **EDUCACIÓN**.

### HECHOS

1. Me encuentro matriculado en **[NOMBRE_DE_LA_INSTITUCIÓN]** desde **[AÑO]**.
2. La institución ha **[NEGADO_LA_MATRÍCULA/IMPUESTO_BARRERAS/COBRADO_PENSIONES_EXCESIVAS]**.
3. Esta situación vulnera mi derecho a la educación y mi proyecto de vida.

### FUNDAMENTOS DE DERECHO

- **Artículo 67 de la Constitución Política**: Derecho a la educación.
- **Ley 115 de 1994**: Ley General de Educación.
- **Sentencia T-302 de 2012**: Prohibición de negar servicio por falta de pago.

### PRETENSIÓN

Solicito se ordene a **[NOMBRE_DE_LA_INSTITUCIÓN_EDUCATIVA]** que en el término de **48 horas** proceda a **[MATRICULAR/PERMITIR_EL_ACCESO/RESTABLECER_EL_DERECHO]**.

Atentamente,

**[NOMBRE_DEL_ACCIONANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Constitucional",
    campos_requeridos: "NOMBRE_DEL_ACCIONANTE,NÚMERO_DE_CÉDULA,NOMBRE_DE_LA_INSTITUCIÓN_EDUCATIVA,AÑO,CIUDAD",
  },
  {
    tipo: "tutela",
    nombre: "Tutela por mínimo vital (pensión)",
    descripcion: "Acción de tutela para proteger el derecho al mínimo vital cuando una pensión es inferior al salario mínimo o no se ha reconocido.",
    contenido: `**SEÑOR**
**JUEZ CONSTITUCIONAL DE TURNO**
**[CIUDAD]**

**Referencia:** Acción de Tutela
**Derecho vulnerado:** Mínimo vital y seguridad social (Arts. 1, 48, 53 C.P.)
**Accionante:** [NOMBRE_DEL_ACCIONANTE]
**Accionado:** [NOMBRE_DEL_FONDO_DE_PENSIONES]

Yo, **[NOMBRE_DEL_ACCIONANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, interpongo **ACCIÓN DE TUTELA** contra **[NOMBRE_DEL_FONDO_DE_PENSIONES]**, para proteger mi derecho al **MÍNIMO VITAL**.

### HECHOS

1. Cumplo los requisitos para obtener pensión de vejez/sobreviviente.
2. La pensión reconocida es de **[MONTO]**, inferior al salario mínimo legal.
3. Esta situación me impide cubrir mis necesidades básicas.

### FUNDAMENTOS DE DERECHO

- **Artículos 1, 48, 53 de la Constitución Política**.
- **Sentencia SU-090 de 2000**: Mínimo vital como derecho fundamental conexo.
- **Ley 100 de 1993**: Sistema General de Pensiones.

### PRETENSIÓN

Solicito se ordene a **[NOMBRE_DEL_FONDO_DE_PENSIONES]** que en el término de **48 horas** ajuste mi pensión al **salario mínimo legal mensual vigente**.

Atentamente,

**[NOMBRE_DEL_ACCIONANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Constitucional",
    campos_requeridos: "NOMBRE_DEL_ACCIONANTE,NÚMERO_DE_CÉDULA,NOMBRE_DEL_FONDO_DE_PENSIONES,MONTO,CIUDAD",
  },

  // DEMANDAS
  {
    tipo: "demanda",
    nombre: "Demanda de pertenencia (prescripción adquisitiva)",
    descripcion: "Demanda para adquirir el dominio de un inmueble por prescripción adquisitiva extraordinaria (10 años de posesión).",
    contenido: `**SEÑOR**
**JUEZ [CIVIL/CIRCUITO] DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Proceso de Pertenencia
**Demandante:** [NOMBRE_DEL_DEMANDANTE]
**Demandado:** [NOMBRE_DEL_PROPIETARIO_REGISTRADO]

Yo, **[NOMBRE_DEL_DEMANDANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, por medio del presente escrito acudo ante su despacho para promover **PROCESO DE PERTENENCIA** sobre el inmueble **[DESCRIPCIÓN_DEL_INMUEBLE]**, con base en los siguientes:

### HECHOS

1. Desde **[FECHA_DE_INICIO_DE_POSESIÓN]** poseo el inmueble ubicado en **[DIRECCIÓN]**.
2. Mi posesión ha sido **continua, pacífica y pública** durante más de **10 años**.
3. El inmueble se encuentra registrado en la Oficina de Registro de Instrumentos Públicos de **[CIUDAD]** bajo la matrícula inmobiliaria No. **[NÚMERO]**.
4. El propietario registrado es **[NOMBRE_DEL_PROPIETARIO]**, pero he ejercido actos de señor y dueño.

### FUNDAMENTOS DE DERECHO

- **Artículos 2510, 2511, 2512 del Código Civil**: Prescripción adquisitiva extraordinaria.
- **Artículo 58 de la Constitución Política**: Derecho de propiedad.

### PRETENSIÓN

Solicito se declare que he adquirido por **prescripción adquisitiva extraordinaria** el dominio del inmueble **[DESCRIPCIÓN_DEL_INMUEBLE]**, y se ordene su inscripción a mi nombre en el Registro de Instrumentos Públicos.

### PRUEBAS

1. Certificado de tradición y libertad.
2. Avalúo catastral.
3. Testimonios de vecinos.
4. Recibos de servicios públicos.

Atentamente,

**[NOMBRE_DEL_DEMANDANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**
Dirección: **[DIRECCIÓN]**
Teléfono: **[TELÉFONO]**`,
    area: "Civil",
    campos_requeridos: "NOMBRE_DEL_DEMANDANTE,NÚMERO_DE_CÉDULA,NOMBRE_DEL_PROPIETARIO_REGISTRADO,DESCRIPCIÓN_DEL_INMUEBLE,FECHA_DE_INICIO_DE_POSESIÓN,DIRECCIÓN,CIUDAD,NÚMERO,TELÉFONO",
  },
  {
    tipo: "demanda",
    nombre: "Demanda ejecutiva (título valor)",
    descripcion: "Demanda ejecutiva para cobrar una obligación documentada en un título valor (pagaré, letra de cambio, cheque).",
    contenido: `**SEÑOR**
**JUEZ [CIVIL/CIRCUITO] DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Proceso Ejecutivo
**Demandante:** [NOMBRE_DEL_DEMANDANTE]
**Demandado:** [NOMBRE_DEL_DEMANDADO]

Yo, **[NOMBRE_DEL_DEMANDANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, acudo ante su despacho para promover **PROCESO EJECUTIVO** contra **[NOMBRE_DEL_DEMANDADO]**, con base en el **[PAGARÉ/LETRA_DE_CAMBIO/CHEQUE]** anexo, por la suma de **[MONTO]**.

### HECHOS

1. El **[FECHA]**, el demandado suscribió a mi favor un **[PAGARÉ/LETRA_DE_CAMBIO/CHEQUE]** por la suma de **[MONTO]**.
2. La obligación venció el **[FECHA_DE_VENCIMIENTO]** y no ha sido pagada.
3. He agotado los medios de cobro extrajudicial sin éxito.

### FUNDAMENTOS DE DERECHO

- **Artículos 488 y siguientes del Código de Comercio**: Títulos valores.
- **Artículo 422 del Código General del Proceso**: Proceso ejecutivo.

### PRETENSIÓN

Solicito se libre mandamiento de pago contra **[NOMBRE_DEL_DEMANDADO]** por la suma de **[MONTO]** más intereses y costas.

### PRUEBAS

1. **[PAGARÉ/LETRA_DE_CAMBIO/CHEQUE]** original.
2. Certificado de no pago (si aplica).

Atentamente,

**[NOMBRE_DEL_DEMANDANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Civil",
    campos_requeridos: "NOMBRE_DEL_DEMANDANTE,NÚMERO_DE_CÉDULA,NOMBRE_DEL_DEMANDADO,MONTO,FECHA,FECHA_DE_VENCIMIENTO,CIUDAD",
  },
  {
    tipo: "demanda",
    nombre: "Demanda de restitución de inmueble arrendado",
    descripcion: "Demanda para recuperar la posesión de un inmueble arrendado cuando el arrendatario no lo devuelve al terminar el contrato.",
    contenido: `**SEÑOR**
**JUEZ [CIVIL/MUNICIPAL] DE [CIUDAD]**
**E. S. D.**

**Referencia:** Proceso de Restitución de Inmueble Arrendado
**Demandante:** [NOMBRE_DEL_ARRENDADOR]
**Demandado:** [NOMBRE_DEL_ARRENDATARIO]

Yo, **[NOMBRE_DEL_ARRENDADOR]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, acudo ante su despacho para promover **PROCESO DE RESTITUCIÓN DE INMUEBLE ARRENDADO** contra **[NOMBRE_DEL_ARRENDATARIO]**.

### HECHOS

1. El **[FECHA]** celebré contrato de arrendamiento con el demandado sobre el inmueble ubicado en **[DIRECCIÓN]**.
2. El contrato terminó el **[FECHA_DE_TERMINACIÓN]** por **[VENCIMIENTO_DEL_PLAZO/INCUMPLIMIENTO]**.
3. El demandado se niega a restituir el inmueble pese a mis requerimientos.

### FUNDAMENTOS DE DERECHO

- **Artículos 2004, 2005, 2006 del Código Civil**.
- **Ley 820 de 2003**: Régimen de arrendamiento de vivienda urbana.

### PRETENSIÓN

Solicito se ordene la **restitución del inmueble** ubicado en **[DIRECCIÓN]** y el pago de cánones de arrendamiento causados.

Atentamente,

**[NOMBRE_DEL_ARRENDADOR]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Civil",
    campos_requeridos: "NOMBRE_DEL_ARRENDADOR,NÚMERO_DE_CÉDULA,NOMBRE_DEL_ARRENDATARIO,FECHA,FECHA_DE_TERMINACIÓN,DIRECCIÓN,CIUDAD",
  },

  // PODERES
  {
    tipo: "poder",
    nombre: "Poder general para actuaciones judiciales",
    descripcion: "Poder general para que un abogado represente a su cliente en todas las actuaciones judiciales.",
    contenido: `**PODER GENERAL**

Yo, **[NOMBRE_DEL_PODERDANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]** expedida en **[LUGAR_DE_EXPEDICIÓN]**, por medio del presente documento confiero **PODER GENERAL, AMPLIO Y SUFICIENTE** al abogado **[NOMBRE_DEL_ABOGADO]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA_DEL_ABOGADO]** y tarjeta profesional No. **[NÚMERO_DE_TARJETA_PROFESIONAL]** del Consejo Superior de la Judicatura, para que en mi nombre y representación actúe en todos los procesos judiciales, administrativos y arbitrales en los que sea parte.

### FACULTADES

El apoderado podrá:

1. Promover y contestar demandas.
2. Interponer y sustentar recursos.
3. Solicitar y practicar pruebas.
4. Conciliar, transigir y desistir.
5. Recibir notificaciones.
6. Cobrar y recibir sumas de dinero.
7. Sustituir el poder y revocar la sustitución.
8. Realizar todos los actos necesarios para la defensa de mis intereses.

### VIGENCIA

Este poder tendrá vigencia hasta que sea revocado expresamente por escrito.

En constancia, firmo en **[CIUDAD]** a los **[DÍA]** días del mes de **[MES]** de **[AÑO]**.

**[NOMBRE_DEL_PODERDANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Procedimental",
    campos_requeridos: "NOMBRE_DEL_PODERDANTE,NÚMERO_DE_CÉDULA,LUGAR_DE_EXPEDICIÓN,NOMBRE_DEL_ABOGADO,NÚMERO_DE_CÉDULA_DEL_ABOGADO,NÚMERO_DE_TARJETA_PROFESIONAL,CIUDAD,DÍA,MES,AÑO",
  },
  {
    tipo: "poder",
    nombre: "Poder especial para proceso específico",
    descripcion: "Poder especial para representar a un cliente en un proceso judicial específico.",
    contenido: `**PODER ESPECIAL**

Yo, **[NOMBRE_DEL_PODERDANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, confiero **PODER ESPECIAL** al abogado **[NOMBRE_DEL_ABOGADO]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA_DEL_ABOGADO]** y tarjeta profesional No. **[NÚMERO_DE_TARJETA_PROFESIONAL]**, para que en mi nombre y representación actúe en el proceso **[TIPO_DE_PROCESO]** que se sigue ante el **[JUZGADO]** de **[CIUDAD]**, bajo el radicado No. **[NÚMERO_DE_RADICADO]**.

### FACULTADES ESPECIALES

1. Promover el proceso y presentar la demanda.
2. Contestar demandas y reconvenciones.
3. Interponer y sustentar recursos de apelación, reposición y casación.
4. Solicitar y practicar pruebas.
5. Conciliar y transigir.
6. Recibir notificaciones.

En constancia, firmo en **[CIUDAD]** a los **[DÍA]** días del mes de **[MES]** de **[AÑO]**.

**[NOMBRE_DEL_PODERDANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Procedimental",
    campos_requeridos: "NOMBRE_DEL_PODERDANTE,NÚMERO_DE_CÉDULA,NOMBRE_DEL_ABOGADO,NÚMERO_DE_CÉDULA_DEL_ABOGADO,NÚMERO_DE_TARJETA_PROFESIONAL,TIPO_DE_PROCESO,JUZGADO,CIUDAD,NÚMERO_DE_RADICADO,DÍA,MES,AÑO",
  },

  // DERECHOS DE PETICIÓN
  {
    tipo: "derecho_peticion",
    nombre: "Derecho de petición general",
    descripcion: "Derecho de petición genérico para solicitar información o actuación a cualquier autoridad pública o privada.",
    contenido: `**[NOMBRE_DE_LA_ENTIDAD]**
**[DIRECCIÓN_DE_LA_ENTIDAD]**
**[CIUDAD]**

**Asunto:** Derecho de petición (Art. 23 C.P.)
**Referencia:** Solicitud de **[ASUNTO]**

Yo, **[NOMBRE_DEL_PETICIONARIO]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, en ejercicio del derecho de petición consagrado en el **artículo 23 de la Constitución Política** y regulado por la **Ley 1755 de 2015**, respetuosamente solicito:

### PETICIÓN

**[DESCRIPCIÓN_DETALLADA_DE_LA_SOLICITUD]**

### FUNDAMENTOS

**[FUNDAMENTOS_DE_LA_SOLICITUD]**

### ANEXOS

**[LISTA_DE_ANEXOS]**

Agradezco dar respuesta de fondo dentro del término legal de **15 días hábiles**.

Atentamente,

**[NOMBRE_DEL_PETICIONARIO]**
C.C. No. **[NÚMERO_DE_CÉDULA]**
Dirección: **[DIRECCIÓN]**
Teléfono: **[TELÉFONO]**
Email: **[EMAIL]**`,
    area: "Administrativo",
    campos_requeridos: "NOMBRE_DE_LA_ENTIDAD,DIRECCIÓN_DE_LA_ENTIDAD,CIUDAD,ASUNTO,NOMBRE_DEL_PETICIONARIO,NÚMERO_DE_CÉDULA,DESCRIPCIÓN_DETALLADA_DE_LA_SOLICITUD,FUNDAMENTOS_DE_LA_SOLICITUD,LISTA_DE_ANEXOS,DIRECCIÓN,TELÉFONO,EMAIL",
  },
  {
    tipo: "derecho_peticion",
    nombre: "Derecho de petición de documentos",
    descripcion: "Derecho de petición específico para solicitar copias de documentos a una entidad pública.",
    contenido: `**[NOMBRE_DE_LA_ENTIDAD]**
**[DIRECCIÓN_DE_LA_ENTIDAD]**
**[CIUDAD]**

**Asunto:** Derecho de petición de documentos (Art. 23 C.P., Ley 1712 de 2014)

Yo, **[NOMBRE_DEL_PETICIONARIO]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, en ejercicio del derecho de petición y del derecho de acceso a la información pública, solicito:

### PETICIÓN

Se me expidan copias **[SIMPLES/AUTÉNTICAS]** de los siguientes documentos:

1. **[DOCUMENTO_1]**
2. **[DOCUMENTO_2]**
3. **[DOCUMENTO_3]**

### FUNDAMENTOS

- **Artículo 23 de la Constitución Política**: Derecho de petición.
- **Ley 1712 de 2014**: Derecho de acceso a la información pública.
- **Ley 1755 de 2015**: Régimen del derecho de petición.

Agradezco dar respuesta dentro del término de **10 días hábiles** (materia documental).

Atentamente,

**[NOMBRE_DEL_PETICIONARIO]**
C.C. No. **[NÚMERO_DE_CÉDULA]**
Email: **[EMAIL]**`,
    area: "Administrativo",
    campos_requeridos: "NOMBRE_DE_LA_ENTIDAD,DIRECCIÓN_DE_LA_ENTIDAD,CIUDAD,NOMBRE_DEL_PETICIONARIO,NÚMERO_DE_CÉDULA,DOCUMENTO_1,DOCUMENTO_2,DOCUMENTO_3,EMAIL",
  },

  // RECURSOS
  {
    tipo: "recurso",
    nombre: "Recurso de reposición",
    descripcion: "Recurso de reposición contra autos que no son apelables, para que el mismo juez revoque o modifique su decisión.",
    contenido: `**SEÑOR**
**[JUZGADO]**
**[CIUDAD]**

**Referencia:** Recurso de Reposición
**Radicado:** [NÚMERO_DE_RADICADO]
**Auto recurrido:** [FECHA_DEL_AUTO]

Yo, **[NOMBRE_DEL_RECURRENTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, actuando como **[CALIDAD]** dentro del proceso de la referencia, respetuosamente interpongo **RECURSO DE REPOSICIÓN** contra el auto proferido el **[FECHA_DEL_AUTO]**, con base en los siguientes:

### MOTIVOS DE IMPUGNACIÓN

**[ARGUMENTOS_JURÍDICOS_Y_FÁCTICOS]**

### FUNDAMENTOS DE DERECHO

**[NORMAS_Y_JURISPRUDENCIA_APLICABLE]**

### PRETENSIÓN

Solicito se revoque/modifique el auto recurrido y en su lugar se **[DECISIÓN_SOLICITADA]**.

Atentamente,

**[NOMBRE_DEL_RECURRENTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Procedimental",
    campos_requeridos: "JUZGADO,CIUDAD,NÚMERO_DE_RADICADO,FECHA_DEL_AUTO,NOMBRE_DEL_RECURRENTE,NÚMERO_DE_CÉDULA,CALIDAD,ARGUMENTOS_JURÍDICOS_Y_FÁCTICOS,NORMAS_Y_JURISPRUDENCIA_APLICABLE,DECISIÓN_SOLICITADA",
  },
  {
    tipo: "recurso",
    nombre: "Recurso de apelación",
    descripcion: "Recurso de apelación contra sentencias de primera instancia para que el superior jerárquico revise la decisión.",
    contenido: `**SEÑOR**
**[JUZGADO_DE_PRIMERA_INSTANCIA]**
**[CIUDAD]**

**Referencia:** Recurso de Apelación
**Radicado:** [NÚMERO_DE_RADICADO]
**Sentencia recurrida:** [FECHA_DE_LA_SENTENCIA]

Yo, **[NOMBRE_DEL_APELANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, actuando como **[CALIDAD]** dentro del proceso de la referencia, respetuosamente interpongo **RECURSO DE APELACIÓN** contra la sentencia proferida el **[FECHA_DE_LA_SENTENCIA]**, con base en los siguientes:

### AGRAVIOS

**[ARGUMENTOS_JURÍDICOS_Y_FÁCTICOS]**

### FUNDAMENTOS DE DERECHO

**[NORMAS_Y_JURISPRUDENCIA_APLICABLE]**

### PRETENSIÓN

Solicito al superior jerárquico revoque/modifique la sentencia recurrida y en su lugar se **[DECISIÓN_SOLICITADA]**.

Atentamente,

**[NOMBRE_DEL_APELANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**`,
    area: "Procedimental",
    campos_requeridos: "JUZGADO_DE_PRIMERA_INSTANCIA,CIUDAD,NÚMERO_DE_RADICADO,FECHA_DE_LA_SENTENCIA,NOMBRE_DEL_APELANTE,NÚMERO_DE_CÉDULA,CALIDAD,ARGUMENTOS_JURÍDICOS_Y_FÁCTICOS,NORMAS_Y_JURISPRUDENCIA_APLICABLE,DECISIÓN_SOLICITADA",
  },

  // CONTRATOS
  {
    tipo: "contrato",
    nombre: "Contrato de arrendamiento de vivienda urbana",
    descripcion: "Contrato de arrendamiento para vivienda urbana según la Ley 820 de 2003.",
    contenido: `**CONTRATO DE ARRENDAMIENTO DE VIVIENDA URBANA**

Entre los suscritos:

**ARRENDADOR:** [NOMBRE_DEL_ARRENDADOR], identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**.

**ARRENDATARIO:** [NOMBRE_DEL_ARRENDATARIO], identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**.

Hemos celebrado el presente **CONTRATO DE ARRENDAMIENTO** regido por la **Ley 820 de 2003** y las siguientes:

### CLÁUSULAS

**PRIMERA - OBJETO:** El arrendador da en arrendamiento al arrendatario el inmueble ubicado en **[DIRECCIÓN]**.

**SEGUNDA - CANON:** El canon de arrendamiento mensual es de **[MONTO]** pesos, pagaderos dentro de los primeros **[DÍAS]** días de cada mes.

**TERCERA - DURACIÓN:** El contrato tendrá una duración de **[MESES]** meses, contados a partir del **[FECHA_DE_INICIO]**.

**CUARTA - DESTINACIÓN:** El inmueble se destinará exclusivamente para **vivienda**.

**QUINTA - DEPÓSITO:** El arrendatario entrega en depósito la suma de **[MONTO]** para garantizar el cumplimiento del contrato.

**SEXTA - TERMINACIÓN:** El contrato terminará por vencimiento del plazo, mutuo acuerdo, o causal legal.

En constancia, firmamos en **[CIUDAD]** a los **[DÍA]** días del mes de **[MES]** de **[AÑO]**.

**ARRENDADOR:** ___________________
**ARRENDATARIO:** ___________________`,
    area: "Civil",
    campos_requeridos: "NOMBRE_DEL_ARRENDADOR,NÚMERO_DE_CÉDULA,NOMBRE_DEL_ARRENDATARIO,DIRECCIÓN,MONTO,DÍAS,MESES,FECHA_DE_INICIO,CIUDAD,DÍA,MES,AÑO",
  },
  {
    tipo: "contrato",
    nombre: "Contrato de prestación de servicios",
    descripcion: "Contrato de prestación de servicios profesionales sin subordinación laboral.",
    contenido: `**CONTRATO DE PRESTACIÓN DE SERVICIOS**

Entre los suscritos:

**CONTRATANTE:** [NOMBRE_DEL_CONTRATANTE], identificado con NIT/C.C. No. **[NÚMERO]**.

**CONTRATISTA:** [NOMBRE_DEL_CONTRATISTA], identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**.

Hemos celebrado el presente **CONTRATO DE PRESTACIÓN DE SERVICIOS** regido por el **Código de Comercio** y las siguientes:

### CLÁUSULAS

**PRIMERA - OBJETO:** El contratista se obliga a prestar los servicios de **[DESCRIPCIÓN_DE_LOS_SERVICIOS]**.

**SEGUNDA - VALOR:** El valor del contrato es de **[MONTO]** pesos.

**TERCERA - FORMA DE PAGO:** El pago se realizará **[FORMA_DE_PAGO]**.

**CUARTA - DURACIÓN:** El contrato tendrá una duración de **[MESES]** meses, contados a partir del **[FECHA_DE_INICIO]**.

**QUINTA - INDEPENDENCIA:** El contratista actuará con autonomía técnica y directiva, sin subordinación laboral.

**SEXTA - CONFIDENCIALIDAD:** El contratista se obliga a mantener confidencialidad sobre la información del contratante.

En constancia, firmamos en **[CIUDAD]** a los **[DÍA]** días del mes de **[MES]** de **[AÑO]**.

**CONTRATANTE:** ___________________
**CONTRATISTA:** ___________________`,
    area: "Civil",
    campos_requeridos: "NOMBRE_DEL_CONTRATANTE,NÚMERO,NOMBRE_DEL_CONTRATISTA,NÚMERO_DE_CÉDULA,DESCRIPCIÓN_DE_LOS_SERVICIOS,MONTO,FORMA_DE_PAGO,MESES,FECHA_DE_INICIO,CIUDAD,DÍA,MES,AÑO",
  },

  // LIQUIDACIONES
  {
    tipo: "liquidacion",
    nombre: "Liquidación de prestaciones sociales",
    descripcion: "Liquidación completa de prestaciones sociales al terminar un contrato de trabajo.",
    contenido: `**LIQUIDACIÓN DE PRESTACIONES SOCIALES**

**Trabajador:** [NOMBRE_DEL_TRABAJADOR]
**Cédula:** [NÚMERO_DE_CÉDULA]
**Cargo:** [CARGO]
**Fecha de ingreso:** [FECHA_DE_INGRESO]
**Fecha de retiro:** [FECHA_DE_RETIRO]
**Último salario:** $[ÚLTIMO_SALARIO]
**Tiempo de servicios:** [AÑOS] años, [MESES] meses, [DÍAS] días

### CONCEPTOS

| Concepto | Base | Valor |
|----------|------|-------|
| Saldo de salario | [DÍAS] días | $[VALOR] |
| Cesantías | [DÍAS] días | $[VALOR] |
| Intereses de cesantías | [DÍAS] días | $[VALOR] |
| Prima de servicios | [DÍAS] días | $[VALOR] |
| Vacaciones | [DÍAS] días | $[VALOR] |
| Indemnización (si aplica) | [DÍAS] días | $[VALOR] |
| **TOTAL** | | **$[TOTAL]** |

### FÓRMULAS

- **Cesantías:** Último salario × días trabajados / 360
- **Intereses de cesantías:** Cesantías × días / 360 × 0.12
- **Prima:** Último salario × días trabajados / 360
- **Vacaciones:** Último salario × días trabajados / 720

En constancia, firmamos en **[CIUDAD]** a los **[DÍA]** días del mes de **[MES]** de **[AÑO]**.

**EMPLEADOR:** ___________________
**TRABAJADOR:** ___________________`,
    area: "Laboral",
    campos_requeridos: "NOMBRE_DEL_TRABAJADOR,NÚMERO_DE_CÉDULA,CARGO,FECHA_DE_INGRESO,FECHA_DE_RETIRO,ÚLTIMO_SALARIO,AÑOS,MESES,DÍAS,VALOR,TOTAL,CIUDAD,DÍA,MES,AÑO",
  },

  // CONCILIACIONES
  {
    tipo: "conciliacion",
    nombre: "Solicitud de conciliación prejudicial",
    descripcion: "Solicitud de conciliación prejudicial como requisito de procedibilidad antes de iniciar un proceso judicial.",
    contenido: `**SEÑORES**
**[CENTRO_DE_CONCILIACIÓN]**
**[CIUDAD]**

**Asunto:** Solicitud de Conciliación Prejudicial
**Solicitante:** [NOMBRE_DEL_SOLICITANTE]
**Convocado:** [NOMBRE_DEL_CONVOCADO]

Yo, **[NOMBRE_DEL_SOLICITANTE]**, identificado con cédula de ciudadanía No. **[NÚMERO_DE_CÉDULA]**, solicito se cite a conciliación prejudicial a **[NOMBRE_DEL_CONVOCADO]**, con el fin de resolver el conflicto relacionado con **[DESCRIPCIÓN_DEL_CONFLICTO]**.

### HECHOS

**[DESCRIPCIÓN_DE_LOS_HECHOS]**

### PRETENSIÓN

**[PRETENSIÓN_QUE_SE_BUSCA]**

### ANEXOS

1. Copia de cédula de ciudadanía.
2. Documentos soporte.

Agradezco citar al convocado dentro del término legal.

Atentamente,

**[NOMBRE_DEL_SOLICITANTE]**
C.C. No. **[NÚMERO_DE_CÉDULA]**
Dirección: **[DIRECCIÓN]**
Teléfono: **[TELÉFONO]**`,
    area: "Procedimental",
    campos_requeridos: "CENTRO_DE_CONCILIACIÓN,CIUDAD,NOMBRE_DEL_SOLICITANTE,NÚMERO_DE_CÉDULA,NOMBRE_DEL_CONVOCADO,DESCRIPCIÓN_DEL_CONFLICTO,PRETENSIÓN_QUE_SE_BUSCA,DIRECCIÓN,TELÉFONO",
  },
];

async function main() {
  console.log("🚀 Iniciando seed de plantillas críticas...");
  const db = getDb();

  let creadas = 0;
  let saltadas = 0;

  for (const plantilla of plantillasCriticass) {
    try {
      // Verificar si ya existe
      const existe = await db.execute({
        sql: "SELECT id FROM plantillas WHERE nombre = ?",
        args: [plantilla.nombre],
      });

      if (existe.rows.length > 0) {
        saltadas++;
        continue;
      }

      // Insertar plantilla (ajustar columnas según estructura real)
      await db.execute({
        sql: `INSERT INTO plantillas (id, tipo, nombre, descripcion, contenido, area, campos_requeridos) 
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [
          uuidv4(),
          plantilla.tipo,
          plantilla.nombre,
          plantilla.descripcion,
          plantilla.contenido,
          plantilla.area,
          plantilla.campos_requeridos,
        ],
      });

      creadas++;
      console.log(`✅ ${plantilla.nombre} (${plantilla.area})`);
    } catch (error) {
      console.error(`❌ Error con ${plantilla.nombre}:`, error);
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   📋 Total procesadas: ${plantillasCriticass.length}`);
}

main().catch(console.error);
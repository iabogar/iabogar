insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('[TIPO]-[NÚMERO]', '[tutela|demanda|poder|derecho_peticion|recurso]', '[NOMBRE VISIBLE]', '[DESCRIPCIÓN CORTA]', '[CONTENIDO EN MARKDOWN]', '[campo1,campo2,campo3]', '[constitucional|laboral|civil|penal|familia|comercial|administrativo|procedimental]', '1', '2026-12-07 00:17:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-001', 'derecho_peticion', 'Derecho de Petición - Solicitud de información', 'Para solicitar información específica a una entidad pública', '**[CIUDAD], [FECHA]**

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
C.C. No. [NÚMERO]', 'peticionario,entidad,informacion_solicitada', 'administrativo', '1', '2026-12-07 00:00:51', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-002', 'derecho_peticion', 'Derecho de Petición - Solicitud de copias de documentos', 'Para solicitar copias de documentos en poder de una entidad pública', '**[CIUDAD], [FECHA]**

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
C.C. No. [NÚMERO]', 'peticionario,entidad,documentos_solicitados', 'administrativo', '1', '2026-12-07 00:00:51', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-003', 'recurso', 'Recurso de Apelación', 'Recurso de apelación contra providencias de primera instancia', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'recurrente,auto_recurre,razones', 'administrativo', '1', '2026-12-07 00:00:51', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-004', 'demanda', 'Acción de Nulidad y Restablecimiento del Derecho', 'Contra actos administrativos que vulneran derechos particulares', '**SEÑOR**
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
T.P. No. [NÚMERO]', 'demandante,entidad,acto_demandado', 'administrativo', '1', '2026-12-07 00:00:52', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-005', 'demanda', 'Acción de Reparación Directa', 'Para obtener reparación por daños causados por la administración pública', '**SEÑOR**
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
T.P. No. [NÚMERO]', 'demandante,entidad,daño_sufrido', 'administrativo', '1', '2026-12-07 00:00:52', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('adm-006', 'derecho_peticion', 'Queja ante Procuraduría General de la Nación', 'Para presentar queja disciplinaria contra un servidor público', '**[CIUDAD], [FECHA]**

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
C.C. No. [NÚMERO]', 'quejoso,servidor_publico,hechos', 'administrativo', '1', '2026-12-07 00:00:52', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-001', 'demanda', 'Demanda ejecutiva', 'Para cobrar obligaciones claras, expresas y exigibles documentadas en título ejecutivo', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,deudor,titulo_ejecutivo,valor', 'civil', '1', '2026-12-07 00:00:53', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-002', 'demanda', 'Demanda de restitución de inmueble arrendado', 'Para recuperar un inmueble arrendado cuando el arrendatario no lo entrega', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'arrendador,arrendatario,inmueble,causal', 'civil', '1', '2026-12-07 00:00:53', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-003', 'demanda', 'Demanda de divorcio', 'Para solicitar el divorcio ante juez civil de familia', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,conyuge,causal', 'civil', '1', '2026-12-07 00:00:54', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-004', 'demanda', 'Demanda de alimentos', 'Para fijar cuota alimentaria a favor de hijos o parientes', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,alimentante,beneficiario', 'civil', '1', '2026-12-07 00:00:54', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-005', 'demanda', 'Demanda de sucesión intestada', 'Para iniciar la sucesión de una persona que murió sin testamento', '**SEÑOR**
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

**[NOMBRES DE LOS HEREDEROS]**', 'peticionario,causante,herederos', 'civil', '1', '2026-12-07 00:00:54', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('civ-006', 'demanda', 'Demanda de pertenencia', 'Para adquirir la propiedad de un inmueble por prescripción adquisitiva', '**SEÑOR**
**JUEZ CIVIL DEL CIRCUITO DE [CIUDAD]**
**E. S. D.**

**Referencia:** Demanda de pertenencia
**Demandante:** [NOMBRE COMPLETO]
**Inmueble:** [DIRECCIÓN DEL INMUEBLE]

Yo, **[NOMBRE COMPLETO]**, identificado con la cédula de ciudadanía No. **[NÚMERO]**, presento **DEMANDA DE PERTENENCIA** sobre el inmueble ubicado en [DIRECCIÓN], con base en los siguientes:

## HECHOS

1. He poseído el inmueble de manera **pacífica, pública y continua** desde el [FECHA INICIO].

2. La posesión ha sido **ininterrumpida** por más de [5/10] años.

3. He actuado como **propietario** del inmueble: pagando impuestos, realizando mejoras, etc.

## PRETENSIONES

**PRIMERA:** Declarar la pertenencia del inmueble a mi favor.

**SEGUNDA:** Ordenar la inscripción en la Oficina de Registro de Instrumentos Públicos.

## FUNDAMENTOS

- Artículos 2512 y ss. del Código Civil
- Decreto 1250 de 1970

## ANEXOS

1. Certificado de tradición y libertad
2. Recibos de impuestos prediales
3. [Otros documentos]

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]', 'demandante,inmueble,fecha_inicio_posesion', 'civil', '1', '2026-12-07 00:16:46', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('com-001', 'demanda', 'Demanda ejecutiva comercial', 'Para cobrar títulos valores comerciales (pagarés, letras, cheques)', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,deudor,titulo,valor', 'comercial', '1', '2026-12-07 00:00:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('com-002', 'poder', 'Poder para proceso comercial', 'Poder para apoderar abogado en proceso comercial', '**PODER ESPECIAL - PROCESO COMERCIAL**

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
T.P. No. [NÚMERO]', 'poderdante,apoderado,proceso', 'comercial', '1', '2026-12-07 00:00:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('com-003', 'derecho_peticion', 'Carta de cobro prejurídica', 'Último requerimiento de pago antes de iniciar proceso judicial', '**[CIUDAD], [FECHA]**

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
Tel: [TELÉFONO]', 'acreedor,deudor,obligacion,monto', 'comercial', '1', '2026-12-07 00:00:57', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('const-001', 'tutela', 'Tutela contra EPS por negación de servicios de salud', 'Acción de tutela cuando una EPS niega, demora o suspende servicios médicos, medicamentos o tratamientos', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'accionante,eps,derecho_vulnerado,tratamiento_negado', 'constitucional', '1', '2026-12-07 00:00:50', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('const-002', 'tutela', 'Tutela por violación al derecho de petición', 'Cuando una entidad pública no responde un derecho de petición dentro de los términos legales', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'accionante,entidad,peticion_previa,fecha_radicacion', 'constitucional', '1', '2026-12-07 00:00:50', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('const-003', 'tutela', 'Tutela por derecho a la educación', 'Cuando se vulnera el derecho a la educación, especialmente en casos de FOMAG o universidades públicas', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'accionante,entidad_educativa,derecho_vulnerado', 'constitucional', '1', '2026-12-07 00:00:50', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('const-004', 'tutela', 'Tutela por derechos de los niños, niñas y adolescentes', 'Protección de derechos fundamentales de menores: salud, educación, alimentación, protección', '**SEÑOR**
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
En calidad de representante legal del menor [NOMBRE DEL MENOR]', 'menor,representante,entidad,derecho_vulnerado', 'constitucional', '1', '2026-12-07 00:00:51', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('const-005', 'tutela', 'Acción de Cumplimiento', 'Para exigir el cumplimiento de una ley o acto administrativo por parte de una autoridad', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'accionante,autoridad,norma_incumplida', 'constitucional', '1', '2026-12-07 00:00:51', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('demanda-001', 'demanda', 'Demanda Ordinaria Laboral', 'Plantilla para demanda ordinaria en proceso laboral', '**SEÑOR**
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
T.P. No. [NÚMERO] del C.S. de la Judicatura', 'demandante,demandado,juzgado,pretensiones', 'laboral', '1', '2026-12-06 23:23:35', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('demanda-1796606137424', 'demanda', ' Demanda de restitución de inmueble', ' Para recuperar inmueble arrendado', 'DEMANDA DE RESTITUCIÓN DE INMUEBLE ARRENDADO
Señor Juez Civil Municipal de Medellín (Reparto)

Referencia: Proceso verbal de restitución de inmueble arrendado.
Demandante: 
Demandado: 
Inmueble: 
Causal de restitución: 

Yo, Carlos Andrés Ramírez Gómez, mayor de edad, identificado con cédula de ciudadanía ficticia No. 1.000.000.001, actuando en calidad de apoderado judicial de la señora María Fernanda López Torres, respetuosamente presento DEMANDA DE RESTITUCIÓN DE INMUEBLE ARRENDADO contra el señor Juan Sebastián Martínez Ríos, con fundamento en los siguientes:
I. HECHOS
PRIMERO. La señora María Fernanda López Torres, en calidad de arrendadora, celebró contrato de arrendamiento de vivienda urbana con el señor Juan Sebastián Martínez Ríos, en calidad de arrendatario.

SEGUNDO. El contrato tuvo por objeto el inmueble ubicado ficticiamente en la Calle 45 No. 70-25, apartamento 302, Medellín, Antioquia.

TERCERO. El contrato se celebró por un término inicial de doce (12) meses, con un canon mensual de arrendamiento de UN MILLÓN DOSCIENTOS MIL PESOS ($1.200.000).

CUARTO. El arrendatario se comprometió a pagar el canon de arrendamiento dentro de los primeros cinco (5) días de cada mes.

QUINTO. El demandado incumplió su obligación de pago, adeudando los cánones correspondientes a los meses de septiembre, octubre y noviembre de 2026.

SEXTO. La arrendadora realizó varios requerimientos de pago sin obtener respuesta satisfactoria por parte del arrendatario.

SÉPTIMO. Como consecuencia del incumplimiento contractual, la demandante solicita la terminación del contrato y la restitución material del inmueble.
II. PRETENSIONES
PRIMERA. Que se declare terminado el contrato de arrendamiento celebrado entre las partes por incumplimiento de las obligaciones contractuales.

SEGUNDA. Que se ordene al demandado restituir y entregar materialmente el inmueble objeto del contrato.

TERCERA. Que se condene al demandado al pago de los cánones de arrendamiento adeudados, debidamente acreditados dentro del proceso.

CUARTA. Que se condene al demandado al pago de las costas y agencias en derecho, si hay lugar a ello.
III. FUNDAMENTOS DE DERECHO
La presente demanda se fundamenta en las disposiciones pertinentes de:
- Ley 820 de 2003, sobre arrendamiento de vivienda urbana.
- Código General del Proceso, especialmente las disposiciones relativas al proceso de restitución de inmueble arrendado.
- Código Civil colombiano, en las normas aplicables a las obligaciones del arrendador y arrendatario.
IV. PRUEBAS
Solicito tener como pruebas las siguientes:
1. Copia del contrato de arrendamiento.
2. Relación de cánones de arrendamiento pendientes.
3. Copias de los requerimientos de pago enviados al arrendatario.
4. Documentos que acreditan la titularidad o legitimación de la arrendadora.
5. Los demás documentos pertinentes que se aporten durante el proceso.
V. COMPETENCIA Y CUANTÍA
Es usted competente, señor Juez, por la naturaleza del asunto, la ubicación del inmueble y las reglas de competencia establecidas en el Código General del Proceso.

La cuantía se determinará conforme a las disposiciones procesales aplicables a este tipo de controversias.
VI. NOTIFICACIONES
Demandante: María Fernanda López Torres.
Correo electrónico: maria.lopez@correo-ficticio.com

Demandado: Juan Sebastián Martínez Ríos.
Correo electrónico: juan.martinez@correo-ficticio.com

Apoderado judicial: Carlos Andrés Ramírez Gómez.
Correo electrónico: abogado.ramirez@correo-ficticio.com
VII. SOLICITUD FINAL
Por lo anteriormente expuesto, solicito admitir la presente demanda, adelantar el trámite procesal correspondiente y, en sentencia, acceder a las pretensiones formuladas.

Atentamente,

CARLOS ANDRÉS RAMÍREZ GÓMEZ
Abogado – Tarjeta profesional ficticia No. 123.456
Apoderado judicial de la parte demandante.', 'arrendador, arrendatario, inmueble, causal', 'civil', '1', '2026-12-07 01:15:37', '8936ce6a-198f-4ff6-a647-901cea92ebe5');
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('derecho_peticion-1796604154374', 'derecho_peticion', 'Laboral', 'No me pagan horas extras y trabajo sabados y domingos sin descanso', 'La empresa para la que trabajo no paga dominicales, festivos, horas extras ', '5', 'procedimental', '1', '2026-12-07 00:42:34', '8936ce6a-198f-4ff6-a647-901cea92ebe5');
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('fam-001', 'demanda', 'Demanda de divorcio de mutuo acuerdo', 'Cuando ambos cónyuges están de acuerdo con el divorcio', '**SEÑOR**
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
**[NOMBRE CÓNYUGE 2]** - C.C. No. [NÚMERO]', 'cónyuges,hijos,acuerdo', 'familia', '1', '2026-12-07 00:00:55', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('fam-002', 'demanda', 'Demanda de custodia y cuidado personal', 'Para obtener la custodia de un menor', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,menor,otro_progenitor', 'familia', '1', '2026-12-07 00:00:55', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('fam-003', 'demanda', 'Demanda de cuota alimentaria', 'Para fijar cuota alimentaria a favor de hijos', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,alimentante,menor', 'familia', '1', '2026-12-07 00:00:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('fam-004', 'demanda', 'Demanda de filiación', 'Para que se declare judicialmente la paternidad/maternidad', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,demandado,menor', 'familia', '1', '2026-12-07 00:00:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('fam-005', 'demanda', 'Demanda de sucesión intestada familiar', 'Sucesión de un causante con herederos familiares', '**SEÑOR**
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

**[NOMBRES DE LOS HEREDEROS]**', 'herederos,causante,bienes', 'familia', '1', '2026-12-07 00:00:56', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('lab-002', 'demanda', 'Demanda por despido sin justa causa', 'Cuando el empleador termina el contrato sin justa causa y no paga indemnización', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,empleador,fecha_despido,salario', 'laboral', '1', '2026-12-07 00:00:52', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('lab-003', 'demanda', 'Demanda por acoso laboral', 'Cuando el trabajador sufre acoso laboral conforme a la Ley 1010 de 2006', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,acosador,empresa,hechos_acoso', 'laboral', '1', '2026-12-07 00:00:52', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('lab-004', 'demanda', 'Demanda por accidente de trabajo o enfermedad laboral', 'Para obtener reconocimiento de prestaciones por accidente de trabajo o enfermedad laboral', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,arl,empresa,accidente_enfermedad', 'laboral', '1', '2026-12-07 00:00:53', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('lab-005', 'demanda', 'Liquidación de prestaciones sociales', 'Para el reconocimiento y pago de prestaciones sociales no pagadas', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'demandante,empleador,periodo,salario', 'laboral', '1', '2026-12-07 00:00:53', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('lab-006', 'poder', 'Poder para proceso laboral', 'Poder especial para apoderar abogado en proceso laboral', '**PODER ESPECIAL - PROCESO LABORAL**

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
T.P. No. [NÚMERO]', 'poderdante,apoderado,proceso', 'laboral', '1', '2026-12-07 00:00:53', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('pen-001', 'demanda', 'Denuncia penal', 'Para poner en conocimiento de la Fiscalía un hecho que puede ser constitutivo de delito', '**SEÑORES**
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
C.C. No. [NÚMERO]', 'denunciante,denunciado,hecho_delictivo', 'penal', '1', '2026-12-07 00:00:54', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('pen-002', 'poder', 'Poder para proceso penal (víctima)', 'Poder para apoderar abogado en calidad de víctima en proceso penal', '**PODER ESPECIAL - PROCESO PENAL (VÍCTIMA)**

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
T.P. No. [NÚMERO]', 'poderdante,apoderado,proceso', 'penal', '1', '2026-12-07 00:00:54', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('pen-003', 'recurso', 'Recurso de apelación en proceso penal', 'Recurso de apelación contra decisiones en proceso penal', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'recurrente,decision_recurre,razones', 'penal', '1', '2026-12-07 00:00:55', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('pen-004', 'demanda', 'Querella penal', 'Para delitos querellables (injuria, calumnia, violencia intrafamiliar, etc.)', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'querellante,querellado,delito', 'penal', '1', '2026-12-07 00:00:55', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('peticion-001', 'derecho_peticion', 'Derecho de Petición General', 'Plantilla para derecho de petición conforme al artículo 23 de la Constitución', '**[CIUDAD], [FECHA]**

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
Correo: [EMAIL]', 'peticionario,entidad,peticion', 'constitucional', '1', '2026-12-06 23:23:36', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('poder-001', 'poder', 'Poder General para Apoderado Judicial', 'Plantilla de poder general para apoderar abogado en procesos judiciales', '**PODER GENERAL**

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
T.P. No. [NÚMERO] del C.S. de la Judicatura', 'poderdante,apoderado,proceso', 'procedimental', '1', '2026-12-06 23:23:36', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-002', 'demanda', 'Memorial de alegatos de conclusión', 'Escrito para presentar argumentos finales antes de la sentencia', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'otorgante,proceso,argumentos', 'procedimental', '1', '2026-12-07 00:00:57', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-003', 'demanda', 'Solicitud de pruebas', 'Para solicitar al juez que decrete pruebas en el proceso', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'solicitante,proceso,pruebas', 'procedimental', '1', '2026-12-07 00:00:57', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-004', 'demanda', 'Solicitud de copias y certificaciones', 'Para solicitar copias de actuaciones o certificaciones al juzgado', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'solicitante,proceso,documentos', 'procedimental', '1', '2026-12-07 00:00:57', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-005', 'demanda', 'Conciliación extrajudicial', 'Solicitud de conciliación extrajudicial en centro de conciliación', '**SOLICITUD DE CONCILIACIÓN EXTRAJUDICIAL**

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
C.C. No. [NÚMERO]', 'solicitante,contraparte,pretension', 'procedimental', '1', '2026-12-07 00:00:57', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-006', 'demanda', 'Memorial de traslado', 'Para solicitar el traslado de un proceso a otro despacho', '**SEÑOR**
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
C.C. No. [NÚMERO]', 'solicitante,proceso,razon_traslado', 'procedimental', '1', '2026-12-07 00:00:58', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('proc-007', 'recurso', 'Recurso de Queja', 'Cuando se niega el recurso de apelación', '**SEÑOR**
**[JUEZ SUPERIOR]**
**[CIUDAD]**

**Referencia:** Recurso de Queja
**Radicado:** [NÚMERO]

**[NOMBRE COMPLETO]**, interpongo **RECURSO DE QUEJA** porque el juez inferior negó el recurso de apelación interpuesto contra [AUTO/SENTENCIA] de [FECHA].

## MOTIVOS

1. El recurso de apelación fue interpuesto en tiempo y forma.
2. El juez inferior lo negó indebidamente.

## PRETENSIONES

**PRIMERA:** Conceder el recurso de apelación.
**SEGUNDA:** Elevar el expediente al superior.

Atentamente,

**[NOMBRE COMPLETO]**
C.C. No. [NÚMERO]', 'recurrente,auto_nega_apelacion', 'procedimental', '1', '2026-12-07 00:19:12', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('recurso-001', 'recurso', 'Recurso de Reposición', 'Plantilla para recurso de reposición contra providencias judiciales', '**SEÑOR**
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
[T.P. No. si es apoderado]', 'recurrente,auto_recurre,razones', 'procedimental', '1', '2026-12-06 23:23:36', null);
insert into "plantillas" ("id", "tipo", "nombre", "descripcion", "contenido", "campos_requeridos", "area", "activo", "created_at", "usuario_id") values ('tutela-001', 'tutela', 'Acción de Tutela Estándar', 'Plantilla base para acción de tutela por vulneración de derechos fundamentales', '**SEÑOR**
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
C.C. No. [NÚMERO] de [LUGAR]', 'accionante,accionado,derecho_vulnerado,hechos', 'constitucional', '1', '2026-12-06 23:23:35', null);
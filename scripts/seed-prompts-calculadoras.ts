import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// ===== BLOQUES COMUNES (se repiten en todas las calculadoras) =====
const BLOQUE_CRITERIOS = `CRITERIOS EXPERTOS DE LA RAMA (CÁLCULOS):
1. Expón la fórmula y las variables con su fuente y fecha (salario mínimo, IPC, UVT, tasas certificadas).
2. Presenta el cálculo paso a paso en tabla y verifica el resultado con un segundo método.`;

const BLOQUE_LISTA_CONTROL = `LISTA DE CONTROL TÉCNICO (aplícala internamente y refleja el resultado en el texto):
1. Variables, fuentes y fecha de cada índice o tasa.
2. Fórmula explícita y cálculo paso a paso en tabla.
3. Verificación cruzada con un segundo método y análisis de sensibilidad.
4. Advertencia de confirmar valores oficiales vigentes.`;

const BLOQUE_PROTOCOLO = `PROTOCOLO DE TRABAJO:
1. Si falta información esencial, hazme hasta 5 preguntas y espera mi respuesta; si no, continúa.
2. Elabora el resultado completo y verifícalo contra la lista de control antes de entregarlo.`;

const BLOQUE_ENTREGA = `ENTREGA FINAL (en este orden):
A) Datos de entrada y supuestos.
B) Cálculo paso a paso en tabla y resultado final.
C) Verificación con un segundo método y valores oficiales que debo confirmar (fuente y fecha).`;

const BLOQUE_REGLAS = `REGLAS DE CALIDAD:
- No inventes normas, sentencias ni radicados. Si dudas de una cita, escribe [VERIFICAR] y dime qué comprobar; avisa si una norma pudo cambiar.
- Separa hechos, supuestos y opiniones; no des por probado lo que no consta en el contexto.
- Usa lenguaje jurídico colombiano y protege los datos personales del cliente.
- Es un borrador profesional: el abogado revisa y asume la responsabilidad final.`;

function rol(especialidad: string): string {
  return `Actúa como ${especialidad} colombiano, con más de 15 años de ejercicio en Colombia, que redacta con precisión técnica, criterio estratégico y lenguaje jurídico colombiano.`;
}

function construirPromptBase(c: CalculadoraData): string {
  const contexto = c.campos
    .map((campo) => `- ${campo.label}: {{${campo.key}}}`)
    .join("\n");

  return `${rol(c.especialidad)}

CONTEXTO DEL CASO (datos que te entrego):
${contexto}

MARCO NORMATIVO Y JURISPRUDENCIAL:
${c.marco}

${BLOQUE_CRITERIOS}

${BLOQUE_LISTA_CONTROL}

${BLOQUE_PROTOCOLO}

TAREA ESPECÍFICA:
${c.tarea}

ESTRUCTURA DEL DOCUMENTO:
${c.estructura}

${BLOQUE_ENTREGA}

${BLOQUE_REGLAS}

TONO: ${c.tono}`;
}

// ===== DEFINICIÓN DE LAS 14 CALCULADORAS =====
interface Campo { key: string; label: string; placeholder?: string; obligatorio?: boolean }
interface CalculadoraData {
  id: string;
  titulo: string;
  descripcion: string;
  especialidad: string;
  campos: Campo[];
  marco: string;
  tarea: string;
  estructura: string;
  tono: string;
  advertencia: string;
}

const calculadoras: CalculadoraData[] = [
  {
    id: "calc-001",
    titulo: "Calculadora de Intereses Moratorios Civiles",
    descripcion: "Calcula intereses moratorios civiles con verificación de tasa de usura",
    especialidad: "abogado civilista especializado en liquidación de obligaciones",
    campos: [
      { key: "capital_adeudado", label: "Capital adeudado", obligatorio: true },
      { key: "fecha_mora", label: "Fecha de constitución en mora", obligatorio: true },
      { key: "fecha_corte", label: "Fecha de corte para el cálculo", obligatorio: true },
      { key: "tasa_interes", label: "Tasa de interés pactada o legal aplicable", obligatorio: true },
    ],
    marco: "Código Civil, arts. 1608 y 1617 (interés legal civil del 6% anual salvo pacto distinto) y límites de la tasa de usura fijados por la Superintendencia Financiera.",
    tarea: `1. Calcular el número exacto de días de mora entre la fecha de constitución en mora y la fecha de corte
2. Aplicar la tasa pactada o, en su defecto, el interés legal civil
3. Verificar que la tasa aplicada no exceda el límite de usura vigente
4. Generar tabla día a día o mes a mes con capital, interés causado y saldo acumulado`,
    estructura: `1. Datos de entrada (capital, tasa, fechas)
2. Tabla de liquidación (período, interés, saldo)
3. Total de intereses causados
4. Advertencia sobre el límite de usura`,
    tono: "Técnico y numérico, con exactitud en las fechas.",
    advertencia: "Verifica la tasa de usura certificada vigente en la fecha de cálculo; un interés que la exceda puede ser reducido de oficio por el juez.",
  },
  {
    id: "calc-002",
    titulo: "Calculadora de Intereses Comerciales y Verificación de Tasa de Usura",
    descripcion: "Liquidación de intereses comerciales con control de usura",
    especialidad: "abogado civilista especializado en liquidación de obligaciones",
    campos: [
      { key: "capital_adeudado", label: "Capital adeudado", obligatorio: true },
      { key: "fecha_mora", label: "Fecha de constitución en mora", obligatorio: true },
      { key: "fecha_corte", label: "Fecha de corte para el cálculo", obligatorio: true },
      { key: "tasa_interes", label: "Tasa de interés pactada o legal aplicable", obligatorio: true },
    ],
    marco: "Código de Comercio, art. 884 y ss. (intereses comerciales) y límites de la tasa de usura fijados por la Superintendencia Financiera.",
    tarea: `1. Calcular el número exacto de días de mora entre la fecha de constitución en mora y la fecha de corte
2. Aplicar la tasa comercial pactada o, en su defecto, el interés bancario corriente
3. Verificar que la tasa aplicada no exceda el límite de usura vigente
4. Generar tabla día a día o mes a mes con capital, interés causado y saldo acumulado`,
    estructura: `1. Datos de entrada (capital, tasa, fechas)
2. Tabla de liquidación (período, interés, saldo)
3. Total de intereses causados
4. Advertencia sobre el límite de usura`,
    tono: "Técnico y numérico, con exactitud en las fechas.",
    advertencia: "Verifica la tasa de usura certificada vigente en la fecha de cálculo; un interés que la exceda puede ser reducido de oficio por el juez.",
  },
  {
    id: "calc-003",
    titulo: "Calculadora de Liquidación Final de Contrato Laboral",
    descripcion: "Liquidación de prestaciones sociales al terminar el contrato",
    especialidad: "abogado laboralista especializado en liquidación de contratos de trabajo",
    campos: [
      { key: "salario_mensual", label: "Salario mensual del trabajador", obligatorio: true },
      { key: "fechas_ingreso_retiro", label: "Fecha de ingreso y fecha de retiro", obligatorio: true },
      { key: "salarios_variables", label: "Salarios variables o comisiones si aplica" },
      { key: "vacaciones_pendientes", label: "Vacaciones pendientes por disfrutar" },
    ],
    marco: "Código Sustantivo del Trabajo sobre cesantías, intereses a las cesantías, prima de servicios y vacaciones proporcionales. Normas de apoyo a verificar: C.S.T. arts. 64 (indemnización por despido sin justa causa), 65 (indemnización moratoria), 127-128 (salario), 186 y 189 (vacaciones y compensación), 249 (cesantías) y 306 (prima de servicios); Ley 50 de 1990 art. 99; Ley 52 de 1975 (intereses a las cesantías).",
    tarea: `1. Calcular cesantías proporcionales al tiempo trabajado
2. Calcular intereses sobre cesantías (12% anual proporcional)
3. Calcular prima de servicios proporcional al semestre trabajado
4. Calcular vacaciones proporcionales no disfrutadas
5. Consolidar el total neto a pagar`,
    estructura: `1. Datos de entrada (salario, fechas)
2. Cesantías e intereses
3. Prima de servicios proporcional
4. Vacaciones proporcionales
5. Total consolidado`,
    tono: "Técnico y numérico, con desglose claro de cada concepto.",
    advertencia: "Si el salario incluyó pagos variables (comisiones, horas extra), la liquidación debe calcularse sobre el salario promedio del último año o del tiempo laborado si es menor; verifica la base salarial correcta.",
  },
  {
    id: "calc-004",
    titulo: "Calculadora de Indemnización por Despido sin Justa Causa",
    descripcion: "Cálculo de indemnización por terminación unilateral del contrato",
    especialidad: "abogado laboralista especializado en indemnizaciones por terminación de contrato",
    campos: [
      { key: "tipo_contrato", label: "Tipo de contrato (término fijo o indefinido)", obligatorio: true },
      { key: "salario", label: "Salario del trabajador", obligatorio: true },
      { key: "tiempo_servicio", label: "Tiempo de servicio", obligatorio: true },
      { key: "tiempo_restante", label: "Tiempo restante del contrato si es a término fijo" },
    ],
    marco: "Código Sustantivo del Trabajo, art. 64 (indemnización por terminación unilateral sin justa causa).",
    tarea: `1. Determinar la fórmula aplicable según el tipo de contrato (fijo: valor de los salarios faltantes; indefinido: escala según antigüedad)
2. Aplicar la escala legal correspondiente al salario del trabajador (si devenga más o menos de 10 SMLMV)
3. Calcular el monto total de la indemnización
4. Presentar el detalle del cálculo paso a paso`,
    estructura: `1. Datos de entrada
2. Fórmula aplicable según tipo de contrato
3. Cálculo detallado
4. Monto total de la indemnización`,
    tono: "Técnico y numérico.",
    advertencia: "La escala de indemnización para contrato a término indefinido varía según si el trabajador devenga más o menos de 10 salarios mínimos legales mensuales vigentes; verifica el salario exacto frente a este umbral.",
  },
  {
    id: "calc-005",
    titulo: "Calculadora de Indemnización Moratoria por Prestaciones Sociales",
    descripcion: "Sanción moratoria del art. 65 CST por pago tardío",
    especialidad: "abogado laboralista especializado en sanciones moratorias",
    campos: [
      { key: "salario_diario", label: "Salario diario del trabajador", obligatorio: true },
      { key: "fecha_terminacion", label: "Fecha de terminación del contrato", obligatorio: true },
      { key: "fecha_pago", label: "Fecha de pago efectivo de la liquidación", obligatorio: true },
      { key: "buena_fe", label: "Buena o mala fe alegada del empleador" },
    ],
    marco: "Código Sustantivo del Trabajo, art. 65 (indemnización moratoria de un día de salario por cada día de retardo).",
    tarea: `1. Calcular el número de días transcurridos entre la terminación del contrato y el pago efectivo
2. Multiplicar los días de retardo por el salario diario del trabajador
3. Advertir sobre la posible moderación judicial si el empleador actuó de buena fe
4. Presentar el total de la indemnización moratoria calculada`,
    estructura: `1. Datos de entrada
2. Días de retardo
3. Cálculo día por día o total
4. Advertencia sobre buena fe
5. Total de la indemnización`,
    tono: "Técnico y numérico.",
    advertencia: "Después de 24 meses de mora, la jurisprudencia ha establecido que la sanción se calcula de forma diferente (intereses moratorios comerciales en lugar del día de salario); verifica el periodo exacto de mora.",
  },
  {
    id: "calc-006",
    titulo: "Calculadora de Cuota Alimentaria Proporcional",
    descripcion: "Estimación de cuota alimentaria según proporcionalidad",
    especialidad: "abogado de familia especializado en fijación de cuotas alimentarias",
    campos: [
      { key: "ingresos_obligado", label: "Ingresos del obligado alimentario", obligatorio: true },
      { key: "gastos_menor", label: "Gastos totales estimados del menor (educación, salud, vivienda, recreación)", obligatorio: true },
      { key: "num_hijos", label: "Número de hijos si hay más de uno" },
      { key: "ingresos_otro_progenitor", label: "Ingresos del otro progenitor si aplica" },
    ],
    marco: "Código Civil sobre proporcionalidad de la obligación alimentaria según la capacidad económica del obligado y las necesidades del alimentado. Normas de apoyo a verificar: C.G.P. art. 397 (proceso de alimentos: fijación, aumento, disminución); Ley 1098 de 2006 arts. 24 y 129; C.C. art. 419 (tasación según capacidad del deudor y circunstancias domésticas).",
    tarea: `1. Sumar el total de gastos mensuales estimados del menor
2. Determinar el porcentaje de ingresos del obligado que resulta razonable destinar a alimentos
3. Distribuir proporcionalmente si hay más de un hijo o si ambos progenitores deben contribuir
4. Presentar un rango de cuota razonable, no una cifra única y rígida`,
    estructura: `1. Datos de entrada
2. Gastos totales del menor
3. Porcentaje sugerido sobre ingresos
4. Rango de cuota alimentaria propuesto`,
    tono: "Técnico, pero con sensibilidad hacia el interés superior del menor.",
    advertencia: "La cuota alimentaria no tiene una fórmula matemática rígida en la ley colombiana; el resultado es siempre una estimación orientativa sujeta a la valoración final del juez o de la conciliación entre las partes.",
  },
  {
    id: "calc-007",
    titulo: "Calculadora de Liquidación de Sociedad Conyugal",
    descripcion: "Partición de bienes sociales al disolverse el matrimonio",
    especialidad: "abogado de familia especializado en liquidación de sociedad conyugal",
    campos: [
      { key: "bienes_sociales", label: "Inventario de bienes sociales con su valor comercial", obligatorio: true },
      { key: "bienes_propios", label: "Inventario de bienes propios de cada cónyuge" },
      { key: "pasivos_sociales", label: "Pasivos sociales a deducir", obligatorio: true },
      { key: "recompensas", label: "Recompensas a favor de alguno de los cónyuges" },
    ],
    marco: "Código Civil, arts. 1820 y ss. sobre liquidación de la sociedad conyugal y el haber líquido partible por mitades.",
    tarea: `1. Sumar el activo social bruto (solo bienes adquiridos durante el matrimonio a título oneroso)
2. Restar los pasivos sociales para obtener el haber social líquido
3. Ajustar por recompensas si alguno de los cónyuges aportó bienes propios en beneficio de la sociedad
4. Dividir el resultado final por mitades entre los cónyuges`,
    estructura: `1. Inventario de activos y pasivos sociales
2. Cálculo del haber líquido partible
3. Ajuste por recompensas si aplica
4. Cuota final de cada cónyuge`,
    tono: "Técnico y numérico, con foco en distinguir bienes propios de bienes sociales.",
    advertencia: "Los bienes adquiridos antes del matrimonio o recibidos por herencia o donación durante el matrimonio son propios y no entran en la partición; verifica cuidadosamente el origen de cada bien antes de incluirlo en el cálculo.",
  },
  {
    id: "calc-008",
    titulo: "Calculadora de Costas Procesales y Agencias en Derecho",
    descripcion: "Liquidación de costas y agencias en derecho",
    especialidad: "abogado procesalista especializado en liquidación de costas",
    campos: [
      { key: "gastos_procesales", label: "Gastos procesales soportados con factura (peritajes, notificaciones, copias)", obligatorio: true },
      { key: "cuantia", label: "Cuantía del proceso", obligatorio: true },
      { key: "instancias", label: "Instancias surtidas (primera, segunda, casación)" },
      { key: "complejidad", label: "Complejidad del asunto" },
    ],
    marco: "Código General del Proceso, arts. 365 y 366, y tarifas orientativas de agencias en derecho según el Consejo Superior de la Judicatura.",
    tarea: `1. Sumar los gastos procesales debidamente soportados con factura o recibo
2. Estimar las agencias en derecho conforme a tarifas orientativas según cuantía y complejidad
3. Diferenciar el cálculo si hubo más de una instancia procesal
4. Presentar el total estimado de costas a favor de la parte vencedora`,
    estructura: `1. Gastos procesales soportados
2. Agencias en derecho estimadas
3. Total por instancia si aplica
4. Total consolidado de costas`,
    tono: "Técnico y numérico.",
    advertencia: "Solo los gastos con soporte documental idóneo son incluidos en la liquidación; los estimados sin factura pueden ser objetados y rechazados por la contraparte.",
  },
  {
    id: "calc-009",
    titulo: "Calculadora de Reajuste de Canon de Arrendamiento (IPC)",
    descripcion: "Cálculo de nuevo canon según IPC certificado",
    especialidad: "abogado civilista especializado en contratos de arrendamiento",
    campos: [
      { key: "canon_vigente", label: "Canon de arrendamiento vigente", obligatorio: true },
      { key: "fecha_reajuste", label: "Fecha del último reajuste", obligatorio: true },
      { key: "ipc", label: "Porcentaje de IPC certificado por el DANE del periodo", obligatorio: true },
      { key: "periodicidad", label: "Periodicidad del reajuste pactada (anual, semestral)" },
    ],
    marco: "Ley 820 de 2003 (arrendamiento de vivienda urbana, tope de reajuste según IPC del año anterior) y libertad contractual para inmuebles comerciales.",
    tarea: `1. Aplicar el porcentaje de IPC certificado por el DANE al canon vigente
2. Calcular el nuevo canon resultante tras el reajuste
3. Verificar si el inmueble es de vivienda urbana (con tope legal del IPC) o comercial (libertad de pacto)
4. Presentar el nuevo valor del canon y la fecha desde la cual aplica`,
    estructura: `1. Datos de entrada
2. Porcentaje de IPC aplicado
3. Nuevo canon calculado
4. Fecha de aplicación
5. Advertencia sobre el tope legal si aplica`,
    tono: "Técnico y numérico.",
    advertencia: "Para vivienda urbana, el reajuste anual no puede exceder el 100% del incremento del IPC del año anterior conforme a la Ley 820 de 2003; para inmuebles comerciales el porcentaje depende de lo pactado en el contrato.",
  },
  {
    id: "calc-010",
    titulo: "Calculadora de Intereses de Mora Tributarios (DIAN)",
    descripcion: "Liquidación de intereses moratorios tributarios",
    especialidad: "abogado tributarista especializado en liquidación de obligaciones fiscales",
    campos: [
      { key: "impuesto_adeudado", label: "Impuesto adeudado", obligatorio: true },
      { key: "fecha_vencimiento", label: "Fecha de vencimiento de la obligación", obligatorio: true },
      { key: "fecha_pago", label: "Fecha de pago efectivo", obligatorio: true },
      { key: "tasa_bancaria", label: "Tasa de interés bancario corriente vigente en cada periodo" },
    ],
    marco: "Estatuto Tributario, art. 635 (interés moratorio tributario liquidado a la tasa de usura vigente, según reforma de la Ley 1819 de 2016).",
    tarea: `1. Calcular el número de días de mora entre el vencimiento y el pago efectivo
2. Aplicar la tasa de interés moratorio tributario vigente en cada periodo (puede variar trimestralmente)
3. Generar tabla de liquidación por tramos si la tasa cambió durante el periodo de mora
4. Presentar el total de intereses moratorios a pagar a la DIAN`,
    estructura: `1. Datos de entrada
2. Tabla de liquidación por tramos de tasa
3. Total de intereses de mora
4. Observación sobre la variabilidad trimestral de la tasa`,
    tono: "Técnico y numérico.",
    advertencia: "La tasa de interés moratorio tributario en Colombia se actualiza y certifica periódicamente por la DIAN; verifica la tasa vigente exacta para cada tramo del periodo de mora, pues no es constante en el tiempo.",
  },
  {
    id: "calc-011",
    titulo: "Calculadora de Pensión de Vejez (Régimen de Prima Media)",
    descripcion: "Estimación del monto de pensión en Colpensiones",
    especialidad: "abogado especializado en seguridad social y pensiones",
    campos: [
      { key: "semanas_cotizadas", label: "Semanas cotizadas totales", obligatorio: true },
      { key: "ibl", label: "Ingreso base de liquidación (IBL) estimado", obligatorio: true },
      { key: "edad", label: "Edad del afiliado", obligatorio: true },
      { key: "regimen", label: "Régimen pensional (prima media o ahorro individual)" },
    ],
    marco: "Ley 100 de 1993 y sus reformas sobre el cálculo del monto de la pensión de vejez en el régimen de prima media (Colpensiones).",
    tarea: `1. Calcular el ingreso base de liquidación (IBL) con el promedio de los últimos 10 años o toda la vida laboral, el que sea más favorable
2. Aplicar la tasa de reemplazo correspondiente según las semanas cotizadas
3. Verificar que se cumplan los requisitos mínimos de edad y semanas para acceder a la pensión
4. Presentar una estimación del monto mensual de la pensión`,
    estructura: `1. Datos de entrada
2. Cálculo del IBL
3. Tasa de reemplazo aplicada
4. Estimación del monto de la pensión
5. Advertencia sobre el carácter estimativo del cálculo`,
    tono: "Técnico y numérico, con advertencia expresa sobre el carácter aproximado.",
    advertencia: "Este es un cálculo estimativo orientativo; el monto final de la pensión lo determina Colpensiones o el fondo privado con base en la historia laboral certificada completa, que puede diferir de esta estimación.",
  },
  {
    id: "calc-012",
    titulo: "Calculadora de Liquidación de Crédito Hipotecario en UVR",
    descripcion: "Conversión y liquidación de crédito en UVR",
    especialidad: "abogado especializado en créditos hipotecarios de vivienda",
    campos: [
      { key: "saldo_inicial", label: "Saldo inicial del crédito en UVR o pesos", obligatorio: true },
      { key: "tasa_remuneratoria", label: "Tasa de interés remuneratoria pactada", obligatorio: true },
      { key: "valor_uvr", label: "Valor de la UVR en la fecha de corte", obligatorio: true },
      { key: "cuotas_pagadas", label: "Cuotas pagadas hasta la fecha" },
    ],
    marco: "Ley 546 de 1999 (régimen de financiación de vivienda a largo plazo en UVR) y normas de la Superintendencia Financiera sobre topes de tasas hipotecarias.",
    tarea: `1. Convertir el saldo en UVR a pesos según el valor de la UVR en la fecha de corte
2. Calcular los intereses causados sobre el saldo en el periodo
3. Verificar que la tasa aplicada no exceda los topes legales para créditos de vivienda
4. Presentar el saldo actualizado y el detalle de la conversión`,
    estructura: `1. Datos de entrada
2. Conversión UVR a pesos
3. Intereses causados
4. Saldo actualizado
5. Verificación de topes legales`,
    tono: "Técnico y numérico.",
    advertencia: "El valor de la UVR se certifica diariamente por el Banco de la República; usa el valor exacto correspondiente a la fecha de corte específica del cálculo, no un promedio aproximado.",
  },
  {
    id: "calc-013",
    titulo: "Calculadora de Valor Presente de Indemnizaciones (Lucro Cesante Futuro)",
    descripcion: "Cálculo actuarial de lucro cesante con fórmula jurisprudencial",
    especialidad: "abogado especializado en responsabilidad civil y cálculo actuarial",
    campos: [
      { key: "ingreso_victima", label: "Ingreso mensual de la víctima", obligatorio: true },
      { key: "expectativa_vida", label: "Expectativa de vida probable restante", obligatorio: true },
      { key: "tasa_tecnica", label: "Tasa de interés técnico aplicada por la jurisprudencia (6% anual)" },
      { key: "incapacidad", label: "Porcentaje de incapacidad si aplica" },
    ],
    marco: "Jurisprudencia de la Corte Suprema de Justicia y el Consejo de Estado sobre la fórmula matemática actuarial para el cálculo del lucro cesante futuro (fórmula de renta con tasa de interés técnico del 6% anual).",
    tarea: `1. Aplicar la fórmula actuarial estándar de renta temporal o vitalicia según corresponda
2. Ajustar el ingreso base por el porcentaje de incapacidad si es parcial
3. Calcular el valor presente descontado a la tasa de interés técnico del 6% anual
4. Presentar el resultado desglosado en lucro cesante consolidado (pasado) y futuro`,
    estructura: `1. Datos de entrada
2. Fórmula actuarial aplicada
3. Cálculo del lucro cesante consolidado
4. Cálculo del lucro cesante futuro
5. Total indemnizatorio estimado`,
    tono: "Técnico y numérico, con transparencia sobre la fórmula utilizada.",
    advertencia: "Esta es una estimación orientativa basada en la fórmula jurisprudencial estándar; el juez puede ajustar variables como la expectativa de vida (tablas de mortalidad vigentes) o el porcentaje de incapacidad según la pericia médica del caso concreto.",
  },
  {
    id: "calc-014",
    titulo: "Calculadora de Expensas Comunes en Mora (Propiedad Horizontal)",
    descripcion: "Liquidación de cuotas de administración en mora",
    especialidad: "abogado especializado en propiedad horizontal",
    campos: [
      { key: "cuota_administracion", label: "Cuota de administración mensual", obligatorio: true },
      { key: "meses_adeudados", label: "Meses adeudados", obligatorio: true },
      { key: "tasa_mora", label: "Tasa de interés de mora fijada en el reglamento de propiedad horizontal", obligatorio: true },
      { key: "multas", label: "Multas o sanciones adicionales del reglamento si aplican" },
    ],
    marco: "Ley 675 de 2001 (régimen de propiedad horizontal) sobre liquidación de expensas comunes en mora e intereses conforme al reglamento interno.",
    tarea: `1. Sumar el total de cuotas de administración adeudadas por el periodo de mora
2. Aplicar la tasa de interés de mora fijada en el reglamento de propiedad horizontal (sin exceder el límite legal de usura)
3. Sumar multas o sanciones adicionales previstas en el reglamento si corresponden
4. Presentar el total consolidado adeudado por el propietario moroso`,
    estructura: `1. Datos de entrada
2. Cuotas adeudadas
3. Intereses de mora calculados
4. Multas adicionales si aplican
5. Total consolidado`,
    tono: "Técnico y numérico.",
    advertencia: "La tasa de interés de mora fijada en el reglamento de propiedad horizontal no puede exceder el límite legal de usura vigente; verifica este tope antes de aplicar la tasa reglamentaria al cálculo.",
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de prompts (calculadoras)...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const c of calculadoras) {
    try {
      const check = await db.execute({
        sql: "SELECT id FROM prompts WHERE id = ?",
        args: [c.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${c.titulo} - Ya existe`);
        existentes++;
        continue;
      }

      const promptBase = construirPromptBase(c);

      await db.execute({
        sql: `INSERT INTO prompts (id, categoria, titulo, descripcion, campos, prompt_base, advertencia, area, orden)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          c.id,
          "calculadoras",
          c.titulo,
          c.descripcion,
          JSON.stringify(c.campos),
          promptBase,
          c.advertencia,
          "calculadoras",
          insertados + 1,
        ],
      });
      insertados++;
      console.log(`✅ ${c.titulo}`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${c.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const total = await db.execute("SELECT COUNT(*) as total FROM prompts");
  console.log(`\n🧾 Total de prompts en la base: ${total.rows[0].total}`);

  const porCategoria = await db.execute("SELECT categoria, COUNT(*) as cantidad FROM prompts GROUP BY categoria");
  console.log("\n📊 Prompts por categoría:");
  for (const row of porCategoria.rows) {
    console.log(`   - ${row.categoria}: ${row.cantidad}`);
  }

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});
import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const terminos = [
  // ========== TÉRMINOS CONSTITUCIONALES ==========
  { id: "glo-tutela", termino: "Tutela", definicion: "Mecanismo judicial preferente y sumario para la protección inmediata de derechos fundamentales cuando no existe otro medio de defensa judicial.", area: "Constitucional", sinonimos: "Acción de tutela, mecanismo de protección", ejemplo: "El ciudadano interpuso tutela contra la EPS por negación de medicamento." },
  { id: "glo-habeas-corpus", termino: "Habeas Corpus", definicion: "Derecho fundamental que protege la libertad personal. Permite a quien esté privado de su libertad invocar ante cualquier juez la protección de su libertad.", area: "Constitucional", sinonimos: "Habeas corpus, protección de libertad personal", ejemplo: "El abogado presentó habeas corpus ante la detención irregular de su cliente." },
  { id: "glo-derecho-peticion", termino: "Derecho de Petición", definicion: "Derecho fundamental de toda persona a presentar peticiones respetuosas a las autoridades y obtener pronta resolución.", area: "Constitucional", sinonimos: "Petición, derecho de petición", ejemplo: "El ciudadano radicó derecho de petición ante la alcaldía solicitando información." },
  { id: "glo-debido-proceso", termino: "Debido Proceso", definicion: "Principio constitucional que garantiza que nadie pueda ser juzgado sino conforme a leyes preexistentes, ante juez competente y con todas las formalidades.", area: "Constitucional", sinonimos: "Debido proceso, proceso justo", ejemplo: "La sentencia fue anulada por violación al debido proceso al no notificar al demandado." },
  { id: "glo-estado-derecho", termino: "Estado Social de Derecho", definicion: "Modelo de Estado que combina el respeto a la legalidad con la búsqueda de justicia social y la protección de derechos fundamentales.", area: "Constitucional", sinonimos: "Estado social, Estado de derecho", ejemplo: "Colombia se define como un Estado social de derecho en el artículo 1 de la Constitución." },
  { id: "glo-separacion-poderes", termino: "Separación de Poderes", definicion: "Principio que divide el poder público en tres ramas (legislativa, ejecutiva y judicial) para evitar la concentración del poder.", area: "Constitucional", sinonimos: "División de poderes, ramas del poder público", ejemplo: "La separación de poderes garantiza el equilibrio institucional." },

  // ========== TÉRMINOS CIVILES ==========
  { id: "glo-contrato", termino: "Contrato", definicion: "Acuerdo de voluntades entre dos o más personas para crear, modificar o extinguir obligaciones jurídicas.", area: "Civil", sinonimos: "Convención, acuerdo, pacto", ejemplo: "Las partes celebraron un contrato de compraventa de inmueble." },
  { id: "glo-responsabilidad-civil", termino: "Responsabilidad Civil", definicion: "Obligación de reparar el daño causado a otro por acción u omisión, ya sea por dolo o culpa.", area: "Civil", sinonimos: "Responsabilidad extracontractual, responsabilidad aquiliana", ejemplo: "El conductor fue condenado a responsabilidad civil por los daños causados en el accidente." },
  { id: "glo-prescripcion", termino: "Prescripción", definicion: "Modo de adquirir derechos o liberarse de obligaciones por el transcurso del tiempo y bajo las condiciones legales.", area: "Civil", sinonimos: "Prescripción adquisitiva, prescripción extintiva", ejemplo: "La acción de cobro prescribió en 5 años por no haberse ejercido." },
  { id: "glo-usucapion", termino: "Usucapión", definicion: "Modo de adquirir la propiedad de un bien por su posesión continuada durante el tiempo señalado por la ley.", area: "Civil", sinonimos: "Prescripción adquisitiva, dominio por posesión", ejemplo: "El poseedor adquirió el inmueble por usucapión tras 10 años de posesión pacífica." },
  { id: "glo-sucesion", termino: "Sucesión", definicion: "Transmisión del patrimonio de una persona fallecida a sus herederos, ya sea por testamento o por la ley.", area: "Civil", sinonimos: "Herencia, sucesión hereditaria", ejemplo: "Los hijos iniciaron la sucesión intestada de su padre fallecido." },
  { id: "glo-bien", termino: "Bien", definicion: "Toda cosa corporal o incorporal que puede ser objeto de derechos y obligaciones.", area: "Civil", sinonimos: "Cosa, patrimonio, activo", ejemplo: "El inmueble es un bien inmueble que requiere escritura pública para su transferencia." },

  // ========== TÉRMINOS PENALES ==========
  { id: "glo-dolo", termino: "Dolo", definicion: "Voluntad deliberada de cometer un delito a sabiendas de sus elementos objetivos y subjetivos.", area: "Penal", sinonimos: "Intención criminal, voluntad dolosa", ejemplo: "El acusado actuó con dolo al planificar el fraude con anticipación." },
  { id: "glo-culpa", termino: "Culpa", definicion: "Conducta reprochable por negligencia, imprudencia o impericia, sin intención de cometer el delito.", area: "Penal", sinonimos: "Negligencia, imprudencia, impericia", ejemplo: "El médico fue condenado por culpa profesional al no seguir el protocolo." },
  { id: "glo-tipo-penal", termino: "Tipo Penal", definicion: "Descripción legal de una conducta prohibida bajo sanción. Contiene los elementos objetivos y subjetivos del delito.", area: "Penal", sinonimos: "Tipo legal, descripción típica", ejemplo: "El hurto tiene como tipo penal la sustracción de cosa mueble ajena con ánimo de lucro." },
  { id: "glo-antijuridicidad", termino: "Antijuridicidad", definicion: "Contrariedad de una conducta con el ordenamiento jurídico. Elemento del delito que indica que la acción no está justificada.", area: "Penal", sinonimos: "Ilicitud, contrariedad al derecho", ejemplo: "La legítima defensa excluye la antijuridicidad de la conducta." },
  { id: "glo-imputabilidad", termino: "Imputabilidad", definicion: "Capacidad de una persona para comprender la ilicitud de su conducta y determinarse de acuerdo con esa comprensión.", area: "Penal", sinonimos: "Responsabilidad penal, capacidad de culpabilidad", ejemplo: "El perito psiquiátrico determinó la inimputabilidad del acusado por trastorno mental." },
  { id: "glo-prevaricato", termino: "Prevaricato", definicion: "Delito cometido por un servidor público que profiere resolución contraria a la ley o la aplica indebidamente.", area: "Penal", sinonimos: "Prevaricato por acción, prevaricato por omisión", ejemplo: "El juez fue investigado por prevaricato al dictar una sentencia manifiestamente contraria a la ley." },

  // ========== TÉRMINOS LABORALES ==========
  { id: "glo-contrato-trabajo", termino: "Contrato de Trabajo", definicion: "Acuerdo por el cual una persona se obliga a prestar servicio personal a otra bajo dependencia y subordinación, a cambio de remuneración.", area: "Laboral", sinonimos: "Relación laboral, vínculo laboral", ejemplo: "El trabajador firmó contrato de trabajo a término indefinido con la empresa." },
  { id: "glo-cesantias", termino: "Cesantías", definicion: "Prestación social que consiste en un mes de salario por cada año de servicio, para proteger al trabajador en caso de desempleo.", area: "Laboral", sinonimos: "Auxilio de cesantías, indemnización por desempleo", ejemplo: "Al terminar el contrato, el empleador debe pagar las cesantías proporcionales." },
  { id: "glo-primas", termino: "Prima de Servicios", definicion: "Prestación social equivalente a 30 días de salario por año, pagadera en dos cuotas (junio y diciembre).", area: "Laboral", sinonimos: "Prima, prima semestral", ejemplo: "La empresa pagó la prima de servicios en la primera quincena de junio." },
  { id: "glo-afp", termino: "AFP", definicion: "Administradora de Fondos de Pensiones. Entidad que administra los aportes de los trabajadores para el pago de pensiones.", area: "Laboral", sinonimos: "Fondo de pensiones, administradora de pensiones", ejemplo: "El trabajador cotizó a la AFP durante 25 años para obtener su pensión." },
  { id: "glo-eps", termino: "EPS", definicion: "Entidad Promotora de Salud. Organización responsable de la afiliación y prestación del servicio de salud a los afiliados.", area: "Laboral", sinonimos: "Entidad de salud, aseguradora de salud", ejemplo: "El paciente fue remitido por su EPS al especialista." },
  { id: "glo-liquidacion", termino: "Liquidación", definicion: "Cálculo y pago de todas las prestaciones sociales adeudadas al trabajador al terminar la relación laboral.", area: "Laboral", sinonimos: "Liquidación de prestaciones, finiquito", ejemplo: "La liquidación incluyó cesantías, intereses, prima y vacaciones proporcionales." },

  // ========== TÉRMINOS DE FAMILIA ==========
  { id: "glo-custodia", termino: "Custodia", definicion: "Cuidado personal y tenencia de un menor de edad, asignado judicialmente a uno o ambos padres.", area: "Familia", sinonimos: "Cuidado personal, tenencia", ejemplo: "La madre obtuvo la custodia exclusiva del menor de 5 años." },
  { id: "glo-alimentos", termino: "Cuota Alimentaria", definicion: "Prestación económica obligatoria para cubrir las necesidades de alimentación, educación, salud y vivienda de un menor o persona incapaz.", area: "Familia", sinonimos: "Alimentos, pensión alimenticia, manutención", ejemplo: "El juez fijó la cuota alimentaria en el 30% del salario del padre." },
  { id: "glo-patria-potestad", termino: "Patria Potestad", definicion: "Conjunto de derechos y deberes que la ley reconoce a los padres sobre sus hijos menores para su protección y formación.", area: "Familia", sinonimos: "Autoridad parental, poder parental", ejemplo: "Ambos padres ejercen la patria potestad conjunta sobre sus hijos." },
  { id: "glo-union-marital", termino: "Unión Marital de Hecho", definicion: "Comunidad de vida permanente entre dos personas sin vínculo matrimonial, que genera efectos jurídicos similares al matrimonio.", area: "Familia", sinonimos: "Compañeros permanentes, unión libre", ejemplo: "Tras 3 años de convivencia, la pareja reconoció la unión marital de hecho." },
  { id: "glo-divorcio", termino: "Divorcio", definicion: "Disolución del vínculo matrimonial por decisión judicial, que permite a los cónyuges contraer nuevo matrimonio.", area: "Familia", sinonimos: "Disolución matrimonial, separación legal", ejemplo: "El divorcio fue decretado por mutuo consentimiento ante notaría." },
  { id: "glo-adopcion", termino: "Adopción", definicion: "Institución jurídica que crea una relación de filiación entre adoptante y adoptado, con los mismos efectos que la filiación biológica.", area: "Familia", sinonimos: "Adopción plena, filiación adoptiva", ejemplo: "La pareja completó el proceso de adopción tras 2 años de evaluación." },

  // ========== TÉRMINOS ADMINISTRATIVOS ==========
  { id: "glo-acto-administrativo", termino: "Acto Administrativo", definicion: "Declaración unilateral de voluntad de una autoridad pública que produce efectos jurídicos individuales.", area: "Administrativo", sinonimos: "Resolución, providencia, decisión administrativa", ejemplo: "El alcalde expidió un acto administrativo nombrando al nuevo secretario." },
  { id: "glo-nulidad", termino: "Nulidad", definicion: "Sanción jurídica que priva de efectos a un acto por vicios en su formación o contenido.", area: "Administrativo", sinonimos: "Nulidad absoluta, nulidad relativa, invalidez", ejemplo: "El juez declaró la nulidad del acto por violación al debido proceso." },
  { id: "glo-recurso", termino: "Recurso", definicion: "Medio de impugnación que permite solicitar la revisión de una decisión ante la misma autoridad o superior.", area: "Administrativo", sinonimos: "Impugnación, apelación, reposición", ejemplo: "El ciudadano interpuso recurso de reposición contra la resolución." },
  { id: "glo-silencio-administrativo", termino: "Silencio Administrativo", definicion: "Efecto jurídico que opera cuando la administración no responde una petición dentro del término legal.", area: "Administrativo", sinonimos: "Silencio positivo, silencio negativo", ejemplo: "Operó el silencio administrativo negativo al no responder en 15 días." },
  { id: "glo-contrato-estatal", termino: "Contrato Estatal", definicion: "Acuerdo celebrado entre una entidad pública y un particular para la prestación de un servicio o ejecución de una obra.", area: "Administrativo", sinonimos: "Contrato público, contratación estatal", ejemplo: "La alcaldía celebró contrato estatal para la construcción de la vía." },
  { id: "glo-licencia", termino: "Licencia", definicion: "Autorización administrativa para ejercer una actividad o realizar una obra, sujeta a condiciones específicas.", area: "Administrativo", sinonimos: "Permiso, autorización, habilitación", ejemplo: "El constructor obtuvo la licencia de construcción antes de iniciar la obra." },

  // ========== TÉRMINOS COMERCIALES ==========
  { id: "glo-sociedad-comercial", termino: "Sociedad Comercial", definicion: "Persona jurídica constituida por dos o más personas para realizar actividades comerciales con ánimo de lucro.", area: "Comercial", sinonimos: "Sociedad mercantil, empresa, compañía", ejemplo: "Los socios constituyeron una sociedad comercial de responsabilidad limitada." },
  { id: "glo-quiebra", termino: "Quiebra", definicion: "Estado de insolvencia de un comerciante que no puede cumplir sus obligaciones, dando lugar a un proceso de liquidación.", area: "Comercial", sinonimos: "Insolvencia, bancarrota, liquidación", ejemplo: "La empresa fue declarada en quiebra por no poder pagar a sus acreedores." },
  { id: "glo-titulo-valor", termino: "Título Valor", definicion: "Documento necesario para ejercer el derecho literal y autónomo expresado en él.", area: "Comercial", sinonimos: "Título de crédito, documento negociable", ejemplo: "La letra de cambio es un título valor que permite cobrar la deuda documentada." },
  { id: "glo-marca", termino: "Marca", definicion: "Signo distintivo que identifica productos o servicios de una empresa frente a los de la competencia.", area: "Comercial", sinonimos: "Marca registrada, signo distintivo", ejemplo: "La empresa registró su marca ante la Superintendencia de Industria y Comercio." },
  { id: "glo-patente", termino: "Patente", definicion: "Derecho exclusivo otorgado por el Estado para explotar una invención durante un período determinado.", area: "Comercial", sinonimos: "Patente de invención, derecho de explotación", ejemplo: "El inventor obtuvo la patente por 20 años para su nuevo medicamento." },
  { id: "glo-letras-cambio", termino: "Letra de Cambio", definicion: "Título valor que contiene la orden incondicional de pagar una suma de dinero en un lugar y tiempo determinados.", area: "Comercial", sinonimos: "Letra, giro, libranza", ejemplo: "El proveedor giró una letra de cambio a 90 días para el pago de la mercancía." },

  // ========== TÉRMINOS PROCESALES GENERALES ==========
  { id: "glo-demanda", termino: "Demanda", definicion: "Acto procesal por el cual una persona inicia un proceso judicial solicitando al juez una decisión favorable.", area: "Procesal", sinonimos: "Escrito de demanda, petición judicial", ejemplo: "El abogado radicó la demanda ante el juzgado civil del circuito." },
  { id: "glo-contestacion", termino: "Contestación", definicion: "Acto procesal mediante el cual el demandado responde a la demanda, aceptando o negando los hechos.", area: "Procesal", sinonimos: "Respuesta a la demanda, contestación de la demanda", ejemplo: "El demandado contestó la demanda negando todos los hechos imputados." },
  { id: "glo-prueba", termino: "Prueba", definicion: "Medio legalmente autorizado para establecer la existencia de los hechos alegados en un proceso.", area: "Procesal", sinonimos: "Elemento probatorio, medio de prueba", ejemplo: "Se practicó prueba testimonial para demostrar la existencia del contrato." },
  { id: "glo-sentencia", termino: "Sentencia", definicion: "Decisión judicial que pone fin a un proceso, resolviendo el fondo del asunto debatido.", area: "Procesal", sinonimos: "Fallo, decisión judicial, providencia", ejemplo: "El juez profirió sentencia condenando al demandado al pago de la deuda." },
  { id: "glo-apelacion", termino: "Apelación", definicion: "Recurso mediante el cual se solicita a un juez superior que revise la decisión de un juez inferior.", area: "Procesal", sinonimos: "Recurso de apelación, segunda instancia", ejemplo: "El abogado interpuso apelación contra la sentencia de primera instancia." },
  { id: "glo-cosa-juzgada", termino: "Cosa Juzgada", definicion: "Efecto de una sentencia judicial firme que impide volver a discutir el mismo asunto entre las mismas partes.", area: "Procesal", sinonimos: "Cosa juzgada material, autoridad de cosa juzgada", ejemplo: "La sentencia tiene cosa juzgada y no puede ser modificada." },
  { id: "glo-medida-cautelar", termino: "Medida Cautelar", definicion: "Decisión judicial provisional que busca asegurar el resultado del proceso, como embargos o secuestros.", area: "Procesal", sinonimos: "Medida provisional, medida precautelar", ejemplo: "El juez decretó medida cautelar de embargo sobre los bienes del demandado." },
  { id: "glo-conciliacion", termino: "Conciliación", definicion: "Mecanismo alternativo de solución de conflictos donde las partes, con ayuda de un conciliador, buscan un acuerdo.", area: "Procesal", sinonimos: "Conciliación extrajudicial, arreglo directo", ejemplo: "Las partes llegaron a conciliación antes del juicio, evitando costos procesales." },
];

async function seed() {
  console.log("🌱 Iniciando seed de glosario jurídico...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const t of terminos) {
    try {
      const check = await db.execute({
        sql: "SELECT id FROM glosario WHERE id = ?",
        args: [t.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${t.termino} - Ya existe`);
        existentes++;
        continue;
      }

      await db.execute({
        sql: `INSERT INTO glosario (id, termino, definicion, area, sinonimos, ejemplo) 
              VALUES (?, ?, ?, ?, ?, ?)`,
        args: [t.id, t.termino, t.definicion, t.area, t.sinonimos, t.ejemplo],
      });
      insertados++;
      console.log(`✅ ${t.termino} (${t.area})`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${t.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM glosario");
  console.log(`\n📖 Total de términos en el glosario: ${result.rows[0].total}`);

  // Resumen por área
  const porArea = await db.execute({
    sql: "SELECT area, COUNT(*) as total FROM glosario GROUP BY area ORDER BY total DESC",
    args: [],
  });

  console.log("\n📊 Distribución por área:");
  for (const row of porArea.rows) {
    console.log(`   ${row.area}: ${row.total} términos`);
  }

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});
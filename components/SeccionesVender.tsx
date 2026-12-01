import Nitido from "@/components/Nitido";
import Link from "next/link";
import AlEntrar from "@/components/AlEntrar";
import { BOTON, BOTON_CLARO, ENVOLTORIO, Loseta } from "@/components/secciones";
import { Bocadillo, ChipIcono, Etiqueta, ListaViva, Nebulosa, PasosVivos, TarjetaViva } from "@/components/Vida";

/* Secciones de la portada que "venden" Casiopea: el mensaje es que el cliente manda hasta dónde quiere llegar y nosotros le acompañamos
   con datos al momento. Tono: alegre, cercano, tuteo. Nada de promesas de resultado ("podemos", "probamos", "medimos"), sin porcentajes
   inventados y sin nombres de marcas reales. 28-oct (cas·v173): todo con losetas, listas de color y nebulosas; menos párrafo, más tarjeta. */

/** "Soñar en grande": la imagen se construye, y se puede construir para otro público sin perder al de siempre. */
export function SeccionSonarEnGrande() {
  const ideas: [string, string, string][] = [
    ["fiesta", "Tú pones el sueño", "Más clientes, clientes que gasten más, otra línea de negocio. Sin vergüenza."],
    ["diana", "Nosotros lo convertimos en objetivo", "Con tus cifras te decimos si es un sueño o un objetivo, cuánto tardaríamos y qué haría falta."],
    ["lupa", "Probamos, medimos, corregimos", "Una prueba A/B no es una opinión: es una medida. Lo que funciona se queda."],
  ];
  return (
    <section className="relative overflow-hidden bg-noche py-14 text-white sm:py-20" aria-labelledby="sonar-en-grande">
      <Nebulosa oscura variante={1} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta tono="cristal" icono="fiesta">Soñar en grande</Etiqueta>
        <h2 id="sonar-en-grande" className="mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl">Hasta donde tú quieras llegar. <span className="tono2">Y más.</span></h2>
        <p className="mt-5 max-w-3xl text-lg text-white/85">
          ¿Por qué no ir a por clientes que gastan más? Web y campañas para ese público, medido con una prueba A/B. <b className="text-white">Sin perder al cliente de hoy: tú eliges el reparto.</b>
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {ideas.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} claro />
          ))}
        </ul>
        <Bocadillo claro className="mt-8 max-w-3xl">
          No te traemos más de lo que puedas atender. Y si una meta no es realista, te lo decimos y te proponemos un escalón intermedio.
        </Bocadillo>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/panel" className={BOTON}>Prueba «Tus sueños y tus cuentas»</Link>
          <a href="#solicitud" className={BOTON_CLARO}>Cuéntanos tu sueño</a>
        </div>
      </div>
    </section>
  );
}

/** "Cómo trabajamos": un solo contacto, todo el equipo detrás; datos al momento; los errores se buscan cada día. */
export function SeccionComoTrabajamos() {
  const pasos = ["Investigamos", "Probamos", "Medimos", "Corregimos", "Volvemos a probar"];
  const tarjetas: [string, string, string][] = [
    ["sonrisa", "Un encargado de proyecto, y una red detrás", "Al empezar te asignamos una persona, y solo te escribe ella. Detrás, colaboradores de años."],
    ["bombilla", "Una curva de aprendizaje muy pequeña", "El panel te lleva de la mano y cada cosa rara tiene su «?». En pocos días te mueves solo."],
    ["lupa", "Y los errores, a la vista", "Ninguna herramienta está libre de errores. Los buscamos cada día y, si ves uno, nos lo dices con un toque y lo arreglamos."],
  ];
  return (
    <section className="relative overflow-hidden bg-niebla py-14 sm:py-20" aria-labelledby="como-trabajamos">
      <Nebulosa variante={2} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="cohete">Cómo trabajamos</Etiqueta>
        <h2 id="como-trabajamos" className="mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl">Un solo contacto, los especialistas que haga falta</h2>
        <p className="mt-5 max-w-3xl text-lg text-gris">
          Hablas con una persona. Detrás están los especialistas que tu proyecto necesite. Te acompañamos, te asesoramos y te damos todos los datos al momento.
        </p>
        <ol className="mt-8 flex flex-wrap gap-3" aria-label="Nuestro ciclo de trabajo">
          {pasos.map((p, i) => (
            <li key={p} className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 font-bold text-tinta shadow-sm ring-1 ring-linea">
              <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-estrella text-sm font-extrabold">{i + 1}</span>{p}
            </li>
          ))}
        </ol>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {tarjetas.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i + 1} titulo={t} texto={d} />
          ))}
        </ul>
        <Bocadillo className="mt-8 max-w-3xl">No nos quedamos quietos: si trabajamos en equipo, llegamos a la luna.</Bocadillo>
      </div>
    </section>
  );
}

/** Ficha de Google (Perfil de empresa): sección corta para la página de servicios, con llamada a la acción. */
export function SeccionFichaGoogle() {
  const cosas = [
    "Respondemos cada reseña con un texto cuidado, no con un «gracias» suelto.",
    "Publicamos novedades y trabajos terminados, y subimos fotos nuevas.",
    "Servicios, horario y categorías al día, y contestamos las preguntas de tus clientes.",
    "Te damos una tarjeta con código QR para que tus clientes dejen su reseña fácil.",
    "Si te dejan una reseña falsa, reunimos las pruebas y la denunciamos a Google. Quitarla lo decide Google, no podemos asegurarlo.",
    "Anuncios locales para quien busca cerca de ti, en Google y en Maps.",
  ];
  return (
    <section className="relative overflow-hidden bg-niebla py-14 sm:py-20" aria-labelledby="ficha-google">
      <Nebulosa variante={3} />
      <div className={`${ENVOLTORIO} relative grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]`}>
        <div>
          <Etiqueta icono="mapa">Tu ficha de Google</Etiqueta>
          <h2 id="ficha-google" className="mt-5 text-3xl font-extrabold sm:text-5xl">Lo primero que ve quien te busca</h2>
          <p className="mt-5 text-lg text-gris">
            Quien busca «ventanas cerca de mí» ve primero una ficha con tu nota, tus reseñas y tu teléfono. <b className="text-tinta">Es tuya; nosotros la cuidamos con tu permiso y sin quitarte tiempo.</b>
          </p>
          <Bocadillo className="mt-5">Puedes quitarnos el acceso cuando quieras. Tus cuentas son tuyas, siempre.</Bocadillo>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/blog/ficha-de-google-que-es-y-como-sacarle-partido" className={BOTON}>Cómo cuidamos tu ficha</Link>
            <a href="/estudio-gratuito" className="inline-flex min-h-12 items-center justify-center rounded-full px-5 font-bold text-tinta underline underline-offset-4">Que miren la mía, sin compromiso</a>
          </div>
        </div>
        <div className="rounded-[1.8rem] bg-white p-4 shadow-sm ring-1 ring-linea sm:p-5">
          <p className="flex items-center gap-3 font-extrabold"><Loseta icono="estrella" i={4} /> Lo que hacemos por tu ficha</p>
          <ListaViva items={cosas} className="mt-4" />
        </div>
      </div>
    </section>
  );
}

/** Probamos versiones (landings y pruebas A/B, A/B/C/D...), también de la web entera, por el mismo coste. Sin promesas de resultado. */
export function SeccionPruebasAB() {
  const que = [
    "La imagen principal: dos fotos distintas para la misma página.",
    "El titular y el botón: qué frase y qué color hacen que más gente te escriba.",
    "El orden de la página y el formulario: qué se ve primero y qué se pide.",
    "Una landing distinta para cada campaña, servicio o ciudad.",
  ];
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20" aria-labelledby="pruebas-ab">
      <Nebulosa variante={0} />
      <div className={`${ENVOLTORIO} relative grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]`}>
        <div>
          <Etiqueta icono="lupa">Probamos versiones</Etiqueta>
          <h2 id="pruebas-ab" className="mt-5 text-3xl font-extrabold sm:text-5xl">Dos versiones, una medida. También de tu web.</h2>
          <p className="mt-5 text-lg text-gris">
            Landings y pruebas A/B (o A/B/C/D), en los anuncios y en la web. Hay clientes que enseñan <b className="text-tinta">dos imágenes distintas a la mitad de sus visitas</b> para ver cuál les escribe más. De cada prueba se aprende, y eso mejora los resultados.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <TarjetaViva como="div" icono="regalo" i={2} titulo="Por el mismo coste" texto="Una versión alternativa de tu web va dentro de tu cuota. Solemos aconsejarlo nosotros; decides tú." />
            <TarjetaViva como="div" icono="grafica" i={0} titulo="Con números, no a ojo" texto="No prometemos cuánto mejora cada prueba. Te damos el dato para decidir." />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/panel" className={BOTON}>Cómo lo verías en tu panel</Link>
            <a href="/estudio-gratuito" className="inline-flex min-h-12 items-center justify-center rounded-full px-5 font-bold text-tinta underline underline-offset-4">Cuéntanos qué probarías</a>
          </div>
        </div>
        <div className="rounded-[1.8rem] bg-niebla p-4 ring-1 ring-linea sm:p-5">
          <p className="flex items-center gap-3 font-extrabold"><Loseta icono="pagina" i={1} /> Qué se puede probar</p>
          <ListaViva items={que} className="mt-4 [&>li]:bg-white" />
          <Bocadillo className="mt-4">Una prueba necesita visitas suficientes. Con pocas, tarda más en responder. Te lo decimos claro.</Bocadillo>
        </div>
      </div>
    </section>
  );
}

/** "Rápida, eficaz y robándote el menor tiempo posible": sin reuniones ni llamadas, por correo y WhatsApp. Valor de Casiopea. */
export function SeccionTiempo() {
  const pasos: [string, string, string][] = [
    ["mano", "Al principio, un poco de esfuerzo", "Tu parte: accesos, datos y fotos. Nosotros nos volcamos para arrancar cuanto antes."],
    ["cohete", "Después, velocidad de crucero", "Tú, casi todo el tiempo a tu trabajo. Cada vez te robamos menos."],
    ["chat", "Sin reuniones ni llamadas", "Solo si son imprescindibles, y casi nunca lo son. Correo y WhatsApp, breve y rápido."],
  ];
  return (
    <section className="relative overflow-hidden bg-noche py-14 text-white sm:py-20" aria-labelledby="tiempo">
      <Nebulosa oscura variante={0} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta tono="estrella" icono="reloj">Tu tiempo es para tu trabajo</Etiqueta>
        <h2 id="tiempo" className="mt-5 max-w-4xl text-3xl font-extrabold sm:text-5xl">Rápida, eficaz y robándote el menor tiempo posible</h2>
        <p className="mt-5 max-w-3xl text-lg text-white/85">
          <b className="text-white">Todos los clientes que puedas atender, con la menor guerra.</b> No prometemos cifras; sí cuidar tu tiempo.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {pasos.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} claro chip={`Paso ${i + 1}`} />
          ))}
        </ol>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="rounded-[1.6rem] bg-estrella/15 p-6 ring-1 ring-estrella/40">
            <p className="flex items-center gap-3 text-lg font-extrabold text-estrella"><Loseta icono="reloj" i={4} /> Lo que pasa con varios proveedores</p>
            <ul className="mt-3 grid gap-1.5 text-lg">
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-rose-300">✗</span>Reuniones, viajes, llamadas y correos cruzados.</li>
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-rose-300">✗</span>Acabas más en el marketing que en tu trabajo.</li>
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-estrella">✓</span><span><b>Con nosotros no pasa.</b> Es uno de nuestros puntos fuertes.</span></li>
            </ul>
          </div>
          <Bocadillo claro>Tu agenda, para tus clientes. La nuestra, para tu marketing. Así se reparte.</Bocadillo>
        </div>
      </div>
    </section>
  );
}

/** Portada (15-nov-2026): si te atascas, nos conectamos y lo dejamos hecho. Siempre «contigo», nunca «por ti»; sin precio. */
export function SeccionAtascos() {
  const dolores: [string, string, string][] = [
    ["llave", "«Me pide un código y no sé cuál»", "Abrir las cuentas de Google, la ficha o las redes. Son muchas y cada una pide una cosa."],
    ["reloj", "«Lo dejo para mañana»", "Y pasan semanas. No es dejadez: tienes un negocio que atender."],
    ["ojo", "«No sé qué me está pidiendo Google»", "Un aviso, una verificación que no pasa, un acceso que no sabes dar."],
  ];
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20" aria-labelledby="atascos">
      <Nebulosa variante={2} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="mano">Te ayudamos en remoto</Etiqueta>
        <h2 id="atascos" className="mt-5 max-w-4xl text-3xl font-extrabold sm:text-5xl">¿Te atascas? Lo resolvemos contigo.</h2>
        <p className="mt-5 max-w-3xl text-lg text-gris">
          <b className="text-tinta">Lo que a ti te da dolor de cabeza, para nosotros es el día a día.</b> Primero te guiamos por escrito; si no sale, nos conectamos contigo delante.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {dolores.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} />
          ))}
        </ol>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="rounded-[1.6rem] bg-estrella/15 p-6 ring-1 ring-estrella/40">
            <p className="flex items-center gap-3 text-lg font-extrabold"><Loseta icono="mano" i={2} /> Cómo lo arreglamos</p>
            <ul className="mt-3 grid gap-1.5 text-lg">
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-emerald-600">✓</span>Primero, una captura y te decimos qué tocar. Sin llamadas ni videollamadas.</li>
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-emerald-600">✓</span>Si no sale, nos conectamos. Cuentas a tu nombre; contraseñas y tarjeta las tecleas tú.</li>
              <li className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold text-emerald-600">✓</span><span><b>Tú delante, viéndolo todo.</b> Cortas la conexión cuando quieras.</span></li>
            </ul>
            <a href="/ayuda-en-remoto" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-noche px-6 font-bold text-white transition-colors hover:bg-[#1d4ed8]">Ver cómo te ayudamos</a>
          </div>
          <Bocadillo>No somos de frenarnos. Si algo te cuesta, lo hacemos juntos y a otra cosa.</Bocadillo>
        </div>
      </div>
    </section>
  );
}

/** "¿Por qué contratarnos?": el mensaje central de Casiopea. Sin promesas de cifras, sin precios publicados. */
export function SeccionPorQueContratarnos() {
  const razones: [string, string, string][] = [
    ["reloj", "Tu tiempo vuelve a tu trabajo", "Sin reuniones ni llamadas innecesarias. Correo y WhatsApp, breve y rápido."],
    ["sonrisa", "Un solo contacto para todo", "Web, Google, anuncios, redes, CRM e IA. Tu encargado de proyecto lo coordina y es el único que te escribe."],
    ["rayo", "Rápido", "Tu web en unos días, no en meses. Las mejoras, en horas o pocos días, sin presupuestos nuevos."],
    ["grafica", "Todos tus datos, al momento", "Un panel que se entiende a la primera y un CRM que dice de dónde viene cada cliente."],
    ["escudo", "Todo es tuyo", "Dominio, cuentas, ficha de Google y contactos, a tu nombre. No te pedimos tu facturación."],
    ["euro", "Un precio a tu medida", "Sin comisiones sobre tus anuncios y con mucho dentro. Por separado cuesta bastante más."],
  ];
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20" aria-labelledby="por-que">
      <Nebulosa variante={1} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="trofeo">¿Por qué contratarnos?</Etiqueta>
        <h2 id="por-que" className="mt-5 max-w-4xl text-3xl font-extrabold sm:text-5xl">Con nosotros no pierdes tiempo. <span className="tono2">Lo que ganas son datos y trabajo hecho.</span></h2>
        <p className="mt-5 max-w-3xl text-lg text-gris">
          Lo que más oímos: «esto me lleva muchísimo tiempo». <b className="text-tinta">Todo está pensado para quitártelo de encima.</b> No prometemos cifras: medimos cada euro.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {razones.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} chip={`Razón ${i + 1}`} className="bg-niebla ring-0" />
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/blog/por-que-contratar-casiopea-360-tiempo-para-tu-trabajo-y-un-solo-equipo" className={BOTON}>Las seis razones, con detalle</Link>
          <a href="/estudio-gratuito" className="inline-flex min-h-12 items-center justify-center rounded-full px-5 font-bold text-tinta underline underline-offset-4">Pide tu estudio gratuito</a>
        </div>
      </div>
    </section>
  );
}

/** El equipo: una red de especialistas seleccionada desde 2004, autónomos por proyecto, plazos cerrados y un solo contacto. Sin nombres. */
export function SeccionEquipo() {
  const oficios: [string, string, string][] = [
    ["lupa", "SEO y posicionamiento", "Que Google y las IA entiendan tu web y te enseñen a quien te busca."],
    ["diana", "Campañas en Google", "Anuncios de búsqueda y de marca, medidos al céntimo."],
    ["video", "Campañas en Meta", "Facebook e Instagram, con el mensaje y el público correctos."],
    ["pincel", "Diseño", "Imagen, web y materiales que se reconocen y se recuerdan."],
    ["ojo", "Experiencia de usuario", "Que quien llega encuentre lo que busca y dé el paso."],
    ["grafica", "Analítica", "Que cada cifra se mida bien y se entienda."],
    ["chip", "Programación", "Webs rápidas, herramientas a medida y automatizaciones."],
    ["prensa", "Contenidos y textos", "Lo que explicas, escrito para que se lea y convenza."],
  ];
  const claves: [string, string, string][] = [
    ["trofeo", "22 años seleccionando", "Desde 2004, probando y quedándonos con los que cumplen: en calidad, en plazos y en trato."],
    ["euro", "Autónomos, por proyecto", "Cobran por cada proyecto. Sin gasto fijo de personal: no pagas a nadie parado."],
    ["calendario", "Plazos cerrados", "Cada encargo sale con su fecha desde el principio, y se cumple o se te cuenta por qué."],
    ["sonrisa", "Un encargado para tu proyecto", "Al empezar te asignamos una persona. Solo te escribe ella, y coordina a los especialistas."],
  ];
  return (
    <section className="relative overflow-hidden bg-noche py-16 text-white sm:py-24" aria-labelledby="equipo-detras">
      <Nebulosa oscura variante={2} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta tono="cristal" icono="sonrisa">El equipo detrás</Etiqueta>
        <h2 id="equipo-detras" className="mt-5 max-w-4xl text-3xl font-extrabold sm:text-5xl">Un equipo seleccionado durante 22 años</h2>
        <p className="mt-5 max-w-3xl text-lg text-white/85">
          No contratamos a quien tiene un hueco: elegimos con quién queremos trabajar, y llevamos más de veinte años afinando esa lista.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {claves.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} claro />
          ))}
        </ul>
        <h3 className="mt-12 flex items-center gap-3 text-2xl font-extrabold"><Loseta icono="herramienta" i={5} /> Los oficios que cubrimos con especialistas</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {oficios.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} chip="De nuestra red" className="!p-5 [&>h3]:text-lg" />
          ))}
        </ul>
        <Bocadillo claro className="mt-8 max-w-3xl">Por eso el precio es tan bueno: sin oficinas ni plantilla parada, todo va a trabajo hecho.</Bocadillo>
      </div>
    </section>
  );
}

/** Más que marketing (14-nov-2026, Ig): quien lleva tu marketing ha dirigido empresas propias en varios sectores,
    así que opina del negocio y no solo del anuncio. Sin cifras, sin nombres y sin llamarlo consultoría: opinamos, decides tú. */
export function SeccionEmpresarios() {
  const sectores = ["Clínicas de cirugía y medicina estética", "Despacho de abogados", "Empresa de reformas"];
  const claves: [string, string, string][] = [
    ["sonrisa", "Hablamos tu idioma", "Hemos tenido empresas propias, con sus equipos, sus clientes y sus meses malos. Sabemos lo que cuesta conseguir cada cliente."],
    ["grafica", "Miramos el negocio, no solo el anuncio", "Si vemos que una línea te deja más que otra, o que pierdes clientes por algo que no es marketing, te lo decimos."],
    ["firma", "Opinamos, y decides tú", "Qué servicio empujar, qué probar primero, qué zona abrir. Es nuestra experiencia, no una garantía."],
    ["escudo", "Estrategia, presupuestos y números", "Plan de negocio y de marketing, presupuestos, y también lo que rodea a una empresa: fiscal, contabilidad y temas laborales. Te orientamos en todo."],
    ["lupa", "Y si te pierdes, te llevamos al profesional", "Si hace falta un especialista, te decimos cuál. No sustituimos a tu gestor ni a tu abogado."],
    ["sonrisa", "Va dentro de la cuota", "Este asesoramiento de negocio no se cobra aparte: por separado, un asesor estratégico te costaría unos 400 € al mes."],
  ];
  return (
    <section className="relative overflow-hidden bg-niebla py-14 sm:py-20" aria-labelledby="empresarios">
      <Nebulosa variante={2} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="trofeo">Más que marketing</Etiqueta>
        <h2 id="empresarios" className="mt-5 max-w-4xl text-3xl font-extrabold text-tinta sm:text-5xl">
          Antes de llevar tu marketing, <span className="tono2">hemos llevado empresas.</span>
        </h2>
        <p className="mt-5 max-w-3xl text-lg text-gris">
          <b className="text-tinta">No somos solo técnicos de SEO, anuncios o diseño.</b> Hemos sido socios y administradores de grandes empresas, de muchos millones y más de 100 empleados. Sabemos de lo que hablas.
        </p>
        <p className="mt-6 text-sm font-extrabold uppercase tracking-wide text-gris">Sectores en los que hemos dirigido empresas propias</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {sectores.map((x) => (
            <li key={x} className="rounded-full bg-white px-4 py-2 font-bold text-tinta ring-1 ring-linea">{x}</li>
          ))}
        </ul>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {claves.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Tu encargado de proyecto (4-nov-2026, Ig): al empezar se asigna una persona y es la única que escribe al cliente.
    Nada de correos del director, del de SEO, de la diseñadora o del informático. Así no mareamos al cliente. */
// Avisos de ejemplo que van entrando (idea de Ícaro, 4-nov-2026): [icono, de quién, cuándo, texto].
const AVISOS_EN_MARCHA: [string, string, string, string][] = [
  ["crm", "Tu CRM", "ahora", "Nuevo contacto. Viene de Google."],
  ["lista", "Tu encargado", "hoy", "Tu parte de hoy: 3 cosas hechas y comprobadas."],
  ["chat", "WhatsApp", "11:30", "Recordatorio enviado a tu cliente para su cita."],
];

export function SeccionEncargado() {
  const muchos = ["Correo del director", "Correo del de SEO", "Correo de la diseñadora", "Correo del informático", "Correo del de anuncios"];
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20" aria-labelledby="encargado">
      <Nebulosa variante={1} />
      <div className={`${ENVOLTORIO} relative grid items-center gap-10 lg:grid-cols-[1fr_1fr]`}>
        <div>
          <Etiqueta icono="sonrisa">Tu encargado de proyecto</Etiqueta>
          <h2 id="encargado" className="mt-5 text-3xl font-extrabold sm:text-5xl"><Nitido>Una sola persona. <span className="tono2">Siempre la misma.</span></Nitido></h2>
          <p className="mt-5 text-lg text-gris">
            <b className="text-tinta">Al empezar, te asignamos un encargado de proyecto.</b> Es la única persona que te escribe y a quien escribes tú.
          </p>
          <p className="mt-4 text-lg text-gris">Detrás están los especialistas que haga falta. Los coordina él, no tú.</p>
          <Bocadillo className="mt-6 max-w-xl">Así no te mareamos. En nuestra experiencia, todo es mucho más fácil.</Bocadillo>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.6rem] bg-niebla p-5">
            <p className="text-sm font-extrabold uppercase tracking-wide text-gris">Lo que no te va a pasar</p>
            <ul className="mt-4 grid gap-2">
              {muchos.map((m) => (
                <li key={m} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-gris ring-1 ring-linea">
                  <span aria-hidden="true" className="font-extrabold text-rose-600">✕</span>
                  <span className="min-w-0 line-through decoration-rose-400">{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col rounded-[1.6rem] bg-noche p-5 text-white">
            <p className="text-sm font-extrabold uppercase tracking-wide text-estrella">Con nosotros</p>
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-white px-3 py-3 text-tinta">
              <Loseta icono="sonrisa" i={2} />
              <span className="min-w-0">
                <b className="block leading-snug">Tu encargado de proyecto</b>
                <span className="text-sm text-gris">Uno. Para todo.</span>
              </span>
            </div>
            <p className="mt-3 text-sm font-extrabold uppercase tracking-wide text-estrella">Tu cuenta, en marcha</p>
            <AlEntrar>
            <ul className="mt-2 grid gap-2" aria-label="Ejemplo de avisos que te llegan">
              {AVISOS_EN_MARCHA.map(([ic, de, cuando, texto], k) => (
                <li key={texto} className="aviso-entra flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2.5 text-tinta" style={{ animationDelay: `${0.4 + k * 0.7}s` }}>
                  <ChipIcono icono={ic} i={k + 3} tam="h-8 w-8" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2 text-[0.72rem] font-extrabold uppercase tracking-wide text-gris"><span>{de}</span><span className="font-bold normal-case">{cuando}</span></span>
                    <span className="block text-[0.92rem] font-semibold leading-snug">{texto}</span>
                  </span>
                </li>
              ))}
            </ul>
            </AlEntrar>
            <p className="mt-4 text-white/85">Web, Google, anuncios, redes y CRM: te lo cuenta todo la misma persona, por correo o WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Publicidad que informa (18-nov-2026, Ig): el mejor anuncio muestra el trabajo y da soluciones. Sin nombrar a nadie, sin garantías. */
export function SeccionAnuncioInforma() {
  const claves: [string, string, string][] = [
    ["ojo", "Enseña el trabajo", "Una cocina terminada, un salón, una web que carga rápido. Que la persona lo vea antes de llamar."],
    ["bombilla", "Explica cómo se resuelve", "Si tu problema tiene arreglo, el anuncio cuenta cómo. Sin trucos ni palabras gritadas."],
    ["escudo", "Dice lo que es verdad", "Nada de cifras mágicas ni promesas que luego no se cumplen. La confianza se gana una vez."],
  ];
  return (
    <section className="relative overflow-hidden bg-niebla py-14 sm:py-20" aria-labelledby="anuncio-informa">
      <Nebulosa variante={2} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="prensa">Publicidad que informa</Etiqueta>
        <h2 id="anuncio-informa" className="mt-5 max-w-4xl text-3xl font-extrabold text-tinta sm:text-5xl">El mejor anuncio no es el que más grita. <span className="tono2">Es el que informa.</span></h2>
        <p className="mt-5 max-w-3xl text-lg text-gris">
          <b className="text-tinta">Gritar llama la atención un momento. Informar hace que vuelvas a confiar.</b> Cuando el anuncio enseña el trabajo, la persona llama sabiendo lo que quiere.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {claves.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} />
          ))}
        </ul>
        <Bocadillo>Tu competencia puede gritar más. Tú puedes explicarte mejor.</Bocadillo>
      </div>
    </section>
  );
}

/** Lo que no hacemos (4-nov-2026). Cuatro negaciones claras que dan confianza. Sin prometer resultados. */
export function SeccionLoQueNo() {
  const no: [string, string, string][] = [
    ["trofeo", "No prometemos el primer puesto", "Ni en Google ni en las IA: nadie puede. Prometemos método y constancia, medidos con los indicadores que fijamos contigo."],
    ["firma", "No publicamos nada importante sin tu visto bueno", "Campañas nuevas, cambios grandes en la web, respuestas a reseñas y todo lo que cueste dinero: antes, contigo."],
    ["grafica", "No inventamos datos", "Cada cifra dice de dónde sale. Si falta un dato, verás un guion, nunca un cero ni un número puesto a ojo."],
    ["escudo", "No escondemos nuestros errores", "Si nos equivocamos, te lo decimos y lo arreglamos. Y aprendemos cada día de ti y de todos los clientes: por eso a todos les ofrecemos la misma visión 360."],
    ["prensa", "No te llenamos de informes técnicos", "Te contamos qué hemos hecho, cómo lo hemos comprobado y qué toca ahora. En llano."],
  ];
  return (
    <section className="relative overflow-hidden bg-niebla py-14 sm:py-20" aria-labelledby="lo-que-no">
      <Nebulosa variante={3} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta icono="escudo">Para que no haya sorpresas</Etiqueta>
        <h2 id="lo-que-no" className="mt-5 max-w-3xl text-3xl font-extrabold text-tinta sm:text-5xl">Lo que no hacemos</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {no.map(([ic, t, d], i) => (
            <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Precio (1-dic-2026, Ig): SIN cifra. Cada proyecto tiene su precio, que se calcula en el estudio. Nada de tarifa única para todos.
    Sin garantías de resultados; la postura sobre los anuncios (IA o los propios dueños y trabajadores, sin actores) también va aquí. */
export function SeccionPrecio({ compacta = false, sinAhorro = false }: { compacta?: boolean; sinAhorro?: boolean } = {}) {
  const valor: [string, string, string][] = [
    ["grafica", "Optimizamos tus campañas cada semana", "Quitamos lo que gasta sin traer y subimos lo que funciona."],
    ["lupa", "Mejoramos tus resultados, con pruebas", "Pruebas A/B en anuncios y web. Lo que funciona se queda."],
    ["video", "Anuncios con IA o contigo mismo", "Sin actores: con IA o con tu propia gente. Lo hecho con IA, avisado."],
    ["pagina", "Web, SEO y visibilidad en las IA", "Web nueva en días y trabajada para salir en Google y en las IA."],
    ["sonrisa", "Redes, reseñas y un solo encargado", "LinkedIn, Facebook, Instagram y TikTok, y una sola persona que te escribe."],
    ["chip", "CRM, asistente y automatizaciones", "CRM a medida, asistente con IA y avisos que te ahorran trabajo."],
    ["escudo", "Un punto de vista de empresarios", "Hemos dirigido grandes empresas. Te asesoramos en estrategia y números, sin coste aparte."],
  ];
  return (
    <>
    <section id="precio" className="relative overflow-hidden bg-noche py-16 text-white sm:py-24" aria-labelledby="precio-titulo">
      <Nebulosa oscura variante={1} />
      <div className={`${ENVOLTORIO} relative`}>
        <Etiqueta tono="cristal" icono="euro">Lo que cuesta</Etiqueta>
        <h2 id="precio-titulo" className="mt-5 max-w-4xl text-3xl font-extrabold sm:text-5xl">Un precio a tu medida. <span className="tono2">Con todo dentro.</span></h2>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] bg-estrella p-7 text-tinta sm:p-9 lg:sticky lg:top-28">
            <p className="text-sm font-extrabold uppercase tracking-wide opacity-70">Precio</p>
            <p className="mt-2 text-4xl font-extrabold sm:text-5xl">A consultar</p>
            <p className="mt-1 text-lg font-bold">Según tu proyecto. Te lo calculamos en el estudio gratuito.</p>
            <ul className="mt-6 grid gap-2.5 text-base font-semibold">
              {["Sin permanencia ni penalización", "Sin comisión sobre tus anuncios", "Un solo encargado, un solo equipo", "Tus cuentas y tus contactos, siempre tuyos"].map((x) => (
                <li key={x} className="flex items-start gap-2"><span aria-hidden="true" className="font-extrabold">✓</span><span>{x}</span></li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              Aparte, solo lo que pagas a otros: anuncios (directo a Google y Meta), grabación profesional y medios. Nada se compra sin tu visto bueno.
            </p>
            <a href="/estudio-gratuito" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-noche px-6 font-bold text-white transition-colors hover:bg-[#1d4ed8]">Pide tu estudio gratuito</a>
          </div>
          {compacta ? (
            <ul className="grid grid-cols-2 gap-2 sm:hidden">
              {valor.map(([, t]) => (
                <li key={t} className="flex items-start gap-2 rounded-2xl bg-white/[0.07] p-3 text-[0.9rem] font-bold leading-snug ring-1 ring-white/10 last:col-span-2"><span aria-hidden="true" className="text-estrella">✓</span><span>{t}</span></li>
              ))}
            </ul>
          ) : null}
          <ul className={`${compacta ? "hidden sm:grid" : "grid"} gap-4 sm:grid-cols-2 sm:[&>li:last-child]:col-span-2`}>
            {valor.map(([ic, t, d], i) => (
              <TarjetaViva key={t} icono={ic} i={i} titulo={t} texto={d} claro />
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-3xl text-lg text-white/85">
          Y más dentro: reservas, presupuestos con firma, tienda online y vigilancia de tu competencia. <Link href="/servicios#incluido" className="font-bold text-white underline underline-offset-4">Ver todo lo que entra</Link>. Por separado cuesta más: <Link href="/servicios#costes" className="font-bold text-white underline underline-offset-4">míralo con tus números</Link>.
        </p>
        <Bocadillo claro className="mt-6 max-w-3xl">Es una experiencia, no una garantía: lo medimos contigo cada semana y te vas cuando quieras.</Bocadillo>
      </div>
    </section>
    </>
  );
}

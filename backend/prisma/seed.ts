import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

/** Crea un Date en el día D del mes MES_ATRAS meses atrás, al mediodía */
function d(monthsAgo: number, day: number): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth() - monthsAgo, day, 12, 0, 0)
}

async function main(): Promise<void> {
  console.log('🌱 Sembrando datos realistas de demo KIBO — 4 meses con medioPago y ahorro…')

  await prisma.egreso.deleteMany()
  await prisma.ingreso.deleteMany()
  await prisma.gastoFijo.deleteMany()

  // ─────────────────────────────────────────────
  //  INGRESOS — 4 meses
  // ─────────────────────────────────────────────
  await prisma.ingreso.createMany({
    data: [
      // Mes actual
      { fecha: d(0, 1),  descripcion: 'Sueldo julio',            monto: 980_000, categoria: 'Trabajo',   observacion: 'Aumento del 3%', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(0, 8),  descripcion: 'Proyecto app freelance',  monto: 220_000, categoria: 'Freelance',  observacion: 'Cliente: Estudio Mora', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(0, 18), descripcion: 'Venta tablet usada',      monto: 95_000,  categoria: 'Ventas', medioPago: 'efectivo', diezPorCientoGuardado: false },
      // Mes -1
      { fecha: d(1, 1),  descripcion: 'Sueldo junio',            monto: 950_000, categoria: 'Trabajo', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(1, 15), descripcion: 'Landing page + SEO',      monto: 185_000, categoria: 'Freelance', medioPago: 'virtual', diezPorCientoGuardado: false },
      { fecha: d(1, 22), descripcion: 'Venta ropa en Vinted',    monto: 42_000,  categoria: 'Ventas',    observacion: 'Ropa de invierno', medioPago: 'efectivo', diezPorCientoGuardado: false },
      // Mes -2
      { fecha: d(2, 1),  descripcion: 'Sueldo mayo',             monto: 920_000, categoria: 'Trabajo', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(2, 10), descripcion: 'Diseño de logo',          monto: 75_000,  categoria: 'Freelance', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(2, 28), descripcion: 'Reintegro PAMI familiar', monto: 30_000,  categoria: 'Otros', medioPago: 'virtual', diezPorCientoGuardado: false },
      // Mes -3
      { fecha: d(3, 1),  descripcion: 'Sueldo abril',            monto: 920_000, categoria: 'Trabajo', medioPago: 'virtual', diezPorCientoGuardado: true },
      { fecha: d(3, 12), descripcion: 'Bono Pascuas',             monto: 60_000,  categoria: 'Trabajo',   observacion: 'Bono especial', medioPago: 'virtual', diezPorCientoGuardado: false },
    ],
  })

  // ─────────────────────────────────────────────
  //  EGRESOS — 4 meses
  // ─────────────────────────────────────────────
  await prisma.egreso.createMany({
    data: [
      // ── Mes actual ──
      { fecha: d(0, 2),  descripcion: 'Supermercado Día',        monto: 92_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(0, 4),  descripcion: 'Nafta YPF',               monto: 48_000,  categoria: 'Transporte',   esImpulsivo: false },
      { fecha: d(0, 7),  descripcion: 'Zapatillas running',       monto: 115_000, categoria: 'Personal',     esImpulsivo: true,  observacion: 'Compré dos pares — revisar' },
      { fecha: d(0, 10), descripcion: 'Farmacia',                 monto: 18_500,  categoria: 'Personal',     esImpulsivo: false },
      { fecha: d(0, 11), descripcion: 'Cena restaurante',         monto: 56_000,  categoria: 'Ocio',         esImpulsivo: false },
      { fecha: d(0, 13), descripcion: 'Supermercado Carrefour',   monto: 67_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(0, 15), descripcion: 'Netflix + Prime juntos',   monto: 12_000,  categoria: 'Ocio',         esImpulsivo: false },
      { fecha: d(0, 17), descripcion: 'Café y trabajo remoto',    monto: 9_500,   categoria: 'Comida',       esImpulsivo: true },
      { fecha: d(0, 19), descripcion: 'Uber + remises semana',    monto: 22_000,  categoria: 'Transporte',   esImpulsivo: false },
      { fecha: d(0, 22), descripcion: 'Libro técnico',            monto: 14_000,  categoria: 'Personal',     esImpulsivo: false },
      { fecha: d(0, 25), descripcion: 'Mercadería mayorista',     monto: 45_000,  categoria: 'Hogar',        esImpulsivo: false },
      // ── Mes -1 ──
      { fecha: d(1, 3),  descripcion: 'Supermercado semanal',     monto: 84_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(1, 6),  descripcion: 'Nafta',                    monto: 44_000,  categoria: 'Transporte',   esImpulsivo: false },
      { fecha: d(1, 9),  descripcion: 'Ropa temporada invierno',  monto: 88_000,  categoria: 'Personal',     esImpulsivo: true,  observacion: 'Liquidación — revisé al mes siguiente' },
      { fecha: d(1, 14), descripcion: 'Cine + salida',            monto: 28_000,  categoria: 'Ocio',         esImpulsivo: false },
      { fecha: d(1, 16), descripcion: 'Supermercado chico',       monto: 31_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(1, 20), descripcion: 'Regalo cumpleaños mamá',   monto: 65_000,  categoria: 'Otros',        esImpulsivo: false },
      { fecha: d(1, 23), descripcion: 'Detergente y limpieza',    monto: 19_000,  categoria: 'Hogar',        esImpulsivo: false },
      { fecha: d(1, 28), descripcion: 'Uber fin de semana',       monto: 16_000,  categoria: 'Transporte',   esImpulsivo: false },
      // ── Mes -2 ──
      { fecha: d(2, 2),  descripcion: 'Mercado semanal',          monto: 78_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(2, 5),  descripcion: 'GNC vehículo',             monto: 38_000,  categoria: 'Transporte',   esImpulsivo: false },
      { fecha: d(2, 8),  descripcion: 'Auriculares inalámbricos', monto: 72_000,  categoria: 'Personal',     esImpulsivo: true,  observacion: '¿Los necesitaba realmente?' },
      { fecha: d(2, 12), descripcion: 'Obra teatral',             monto: 24_000,  categoria: 'Ocio',         esImpulsivo: false },
      { fecha: d(2, 18), descripcion: 'Supermercado',             monto: 88_000,  categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(2, 24), descripcion: 'Pintura habitación',       monto: 55_000,  categoria: 'Hogar',        esImpulsivo: false },
      // ── Mes -3 ──
      { fecha: d(3, 4),  descripcion: 'Supermercado semana santa', monto: 95_000, categoria: 'Comida',       esImpulsivo: false },
      { fecha: d(3, 6),  descripcion: 'Nafta larga distancia',    monto: 62_000,  categoria: 'Transporte',   esImpulsivo: false },
      { fecha: d(3, 10), descripcion: 'Ropa deportiva impulso',   monto: 80_000,  categoria: 'Personal',     esImpulsivo: true },
      { fecha: d(3, 20), descripcion: 'Salida cumpleaños amigo',  monto: 45_000,  categoria: 'Ocio',         esImpulsivo: false },
      { fecha: d(3, 25), descripcion: 'Ferretería hogar',         monto: 33_000,  categoria: 'Hogar',        esImpulsivo: false },
    ],
  })

  // ─────────────────────────────────────────────
  //  GASTOS FIJOS
  // ─────────────────────────────────────────────
  await prisma.gastoFijo.createMany({
    data: [
      { nombre: 'Alquiler',            monto: 290_000, categoria: 'Alquiler',       frecuencia: 'Mensual',  vencimiento: 5,  pagadoEsteMes: true,  icono: 'home' },
      { nombre: 'Internet Fibertel',   monto: 32_000,  categoria: 'Servicios',      frecuencia: 'Mensual',  vencimiento: 10, pagadoEsteMes: true,  icono: 'wifi' },
      { nombre: 'Luz EDESUR',          monto: 38_000,  categoria: 'Servicios',      frecuencia: 'Mensual',  vencimiento: 15, pagadoEsteMes: false, icono: 'bolt' },
      { nombre: 'Gas natural',         monto: 22_000,  categoria: 'Servicios',      frecuencia: 'Mensual',  vencimiento: 18, pagadoEsteMes: false, icono: 'local_fire_department' },
      { nombre: 'Spotify Premium',     monto: 4_999,   categoria: 'Suscripciones',  frecuencia: 'Mensual',  vencimiento: 12, pagadoEsteMes: true,  icono: 'music_note' },
      { nombre: 'Netflix',             monto: 5_499,   categoria: 'Suscripciones',  frecuencia: 'Mensual',  vencimiento: 20, pagadoEsteMes: true,  icono: 'movie' },
      { nombre: 'Amazon Prime',        monto: 3_299,   categoria: 'Suscripciones',  frecuencia: 'Mensual',  vencimiento: 22, pagadoEsteMes: false, icono: 'local_shipping' },
      { nombre: 'Obra social OSDE',    monto: 52_000,  categoria: 'Otros',          frecuencia: 'Mensual',  vencimiento: 20, pagadoEsteMes: false, icono: 'health_and_safety' },
      { nombre: 'Seguro auto',         monto: 28_000,  categoria: 'Otros',          frecuencia: 'Mensual',  vencimiento: 28, pagadoEsteMes: false, icono: 'directions_car' },
      { nombre: 'Expensas',            monto: 45_000,  categoria: 'Alquiler',       frecuencia: 'Mensual',  vencimiento: 7,  pagadoEsteMes: true,  icono: 'apartment' },
    ],
  })

  const [ingresos, egresos, fijos] = await Promise.all([
    prisma.ingreso.count(),
    prisma.egreso.count(),
    prisma.gastoFijo.count(),
  ])

  console.log(`✅ Seed listo: ${ingresos} ingresos, ${egresos} egresos, ${fijos} gastos fijos`)
}

main()
  .catch((err: unknown) => {
    console.error('❌ Error en seed:', err)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

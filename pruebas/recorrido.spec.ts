import { expect, test } from '@playwright/test';
import { NOMBRES, PROPUESTAS } from '../src/propuestas/propuestas';

for (const propuesta of PROPUESTAS) {
  test.describe(NOMBRES[propuesta], () => {
    test('busca una circular, la abre y la descarga', async ({ page }) => {
      const errores: string[] = [];
      page.on('console', (mensaje) => {
        if (mensaje.type() === 'error') errores.push(mensaje.text());
      });
      page.on('pageerror', (error) => errores.push(error.message));

      await page.goto(`/${propuesta}/`);
      await page
        .getByRole('searchbox', { name: 'Buscar documentos' })
        .fill('CALENDARIO evaluaciones');
      await page.keyboard.press('Enter');

      await expect(page).toHaveURL(/\/circulares\/\?q=/);
      await page
        .getByRole('link', { name: 'Calendario de evaluaciones parciales', exact: true })
        .click();

      await expect(
        page.getByRole('heading', { level: 1, name: 'Calendario de evaluaciones parciales' }),
      ).toBeVisible();
      const descarga = page.waitForEvent('download');
      await page.getByRole('link', { name: 'Descargar todo' }).click();
      expect((await descarga).suggestedFilename()).toBe('documento-de-ejemplo.pdf');
      expect(errores).toEqual([]);
    });

    test('el nombre del sitio regresa a Inicio de la misma propuesta', async ({ page }) => {
      await page.goto(`/${propuesta}/circulares/`);
      // Al terminar la carga, React ya reemplazó el HTML inicial
      await expect(page.locator('[aria-busy=true]')).toHaveCount(0);
      const nombre = page.getByRole('link', { name: /DGETAYCM Chiapas\s*, ir a Inicio$/ });
      expect((await nombre.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await nombre.click();
      await expect(page).toHaveURL(new RegExp(`/${propuesta}/$`));
      await expect(
        page.getByRole('heading', { level: 1, name: 'Área académica DGETAYCM Chiapas' }),
      ).toBeVisible();
    });

    test('en celular, la barra fija regresa con "Inicio"', async ({ page, isMobile }) => {
      test.skip(!isMobile, 'en web el nombre o "Recientes" siguen a la vista');
      await page.goto(`/${propuesta}/planteles/`);
      await expect(page.locator('[aria-busy=true]')).toHaveCount(0);
      const menu = page.getByRole('navigation', { name: 'Secciones' });
      const inicio = menu.getByRole('link', { name: 'Inicio', exact: true });
      await expect(inicio).toBeHidden();

      await page.evaluate(() => window.scrollTo(0, 500));
      await expect(menu.getByRole('link', { name: 'Planteles' })).toBeInViewport({ ratio: 1 });
      await expect(menu.getByRole('link').first()).toHaveText('Inicio');
      await inicio.click();
      await expect(page).toHaveURL(new RegExp(`/${propuesta}/$`));
    });

    test('los filtros viven en la URL y se conservan al cambiar de propuesta', async ({ page }) => {
      await page.goto(`/${propuesta}/circulares/?ciclo=2025-2026&semestre=6`);
      const lista = page.getByRole('region', { name: 'Documentos' }).getByRole('listitem');
      await expect(lista).toHaveCount(6);

      const otra = propuesta === 'a' ? 'b' : 'a';
      await page.getByRole('link', { name: NOMBRES[otra] }).click();
      await expect(page).toHaveURL(new RegExp(`/${otra}/circulares/\\?ciclo=2025-2026&semestre=6`));
      await expect(lista).toHaveCount(6);
    });

    test('sin resultados ofrece quitar los filtros', async ({ page }) => {
      await page.goto(`/${propuesta}/circulares/?ciclo=2026-2027&periodo=feb_jul`);
      const vacio = page.getByText('No encontramos documentos con esos filtros.').locator('..');
      await vacio.getByRole('button', { name: 'Quitar filtros' }).click();
      await expect(page).toHaveURL(new RegExp(`/${propuesta}/circulares/$`));
      await expect(page.getByText('24 documentos').filter({ visible: true })).toBeVisible();
    });

    test('elegir un plantel en la lista marca el punto, y al revés', async ({ page, isMobile }) => {
      const verMapa = () => page.getByRole('tab', { name: 'Mapa' }).click();
      await page.goto(`/${propuesta}/planteles/`);
      const enLista = page.getByRole('button', { name: /^Plantel de ejemplo 6 Palenque, 3/ });
      const enMapa = page.getByRole('button', { name: 'Plantel de ejemplo 6, Palenque' });

      await page.getByRole('button', { name: 'Extensiones de Plantel de ejemplo 6' }).click();
      await expect(page.getByText('Salto de Agua')).toBeVisible();
      await expect(enLista).toHaveAttribute('aria-pressed', 'false');
      await enLista.click();
      if (isMobile) await verMapa();
      await expect(enMapa).toHaveAttribute('aria-pressed', 'true');

      await page.getByRole('button', { name: 'Plantel de ejemplo 5, Ocosingo' }).click();
      await expect(enMapa).toHaveAttribute('aria-pressed', 'false');
      await expect(page).toHaveURL(/plantel=plantel-5/);
    });

    test('si la carga falla, se puede reintentar', async ({ page }) => {
      await page.goto(`/${propuesta}/manuales/?falla=1`);
      await page.getByRole('button', { name: 'Reintentar' }).click();
      await expect(
        page.getByRole('link', { name: 'Portabilidad interna', exact: true }),
      ).toBeVisible();
    });

    test('subir revisa, muestra la vista previa y simula publicar', async ({ page }) => {
      await page.goto(`/${propuesta}/subir/`);
      await page.getByRole('button', { name: 'Vista previa' }).click();
      await expect(page.getByText('Escribe el título.')).toBeVisible();

      await page.getByLabel('Título').fill('Oficio de prueba');
      await page.getByLabel('Fecha').fill('2026-12-14');
      await page.locator('input[type=file]').setInputFiles([
        { name: 'oficio.docx', mimeType: '', buffer: Buffer.from('prueba') },
        { name: 'programa.exe', mimeType: '', buffer: Buffer.from('prueba') },
      ]);
      await expect(page.getByText('programa.exe no es PDF, Word, Excel ni imagen.')).toBeVisible();
      await page.getByText('Revisé que no tiene datos personales').click();
      await page.getByRole('button', { name: 'Vista previa' }).click();

      await expect(page.getByRole('heading', { name: 'Así se verá' })).toBeVisible();
      await expect(page.getByText('14 dic 2026')).toBeVisible();
      await page.getByRole('button', { name: 'Publicar' }).click();
      await expect(page.getByText('Documento publicado')).toBeAttached();
    });
  });
}

for (const propuesta of PROPUESTAS) {
  test(`${NOMBRES[propuesta]} no se desborda de 360 a 1440 px`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'cambia el ancho por su cuenta');
    const vistas = [
      '',
      'circulares/',
      'manuales/',
      'documento/circular-104-2026/',
      'planteles/',
      'subir/',
    ];
    async function medir(vista: string, estado: string) {
      for (const width of [360, 390, 899, 900, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(sobra, `${vista || 'inicio'} ${estado} a ${width} px`).toBe(0);
      }
    }
    for (const vista of vistas) {
      await page.goto(`/${propuesta}/${vista}?espera=1500`);
      await medir(vista, 'cargando');
      await expect(page.locator('[aria-busy=true]')).toHaveCount(0);
      await medir(vista, 'con datos');
    }
  });
}

test('en A, el nombre y las secciones caben en una línea de 900 a 1440 px', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'cambia el ancho por su cuenta');
  await page.goto('/a/circulares/');
  await expect(page.locator('[aria-busy=true]')).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [900, 1024, 1159, 1160, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const cajas = await page
      .locator('header a')
      .filter({ visible: true })
      .evaluateAll((enlaces) => enlaces.map((e) => e.getBoundingClientRect().toJSON()));
    expect(cajas).toHaveLength(7);
    for (const [i, caja] of cajas.entries()) {
      expect(caja.height, `${width} px`).toBe(44);
      if (i > 0) expect(caja.left, `${width} px`).toBeGreaterThanOrEqual(cajas[i - 1].right);
    }
    expect(cajas[6].right).toBeLessThanOrEqual(width - 40);
  }
});

test('solo la política de privacidad dice que el sitio no es oficial, y nada se indexa', async ({
  page,
}) => {
  const rutas = ['/', '/privacidad/', ...PROPUESTAS.flatMap((p) => [`/${p}/`, `/${p}/subir/`])];
  for (const ruta of rutas) {
    await page.goto(ruta);
    const texto = await page.locator('body').innerText();
    expect(/oficial/i.test(texto), ruta).toBe(ruta === '/privacidad/');
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
  }
});

test.describe('movimiento', () => {
  const telon = '[class*=telon]';

  test('el telón sale al cambiar de página, no en la primera carga ni al filtrar', async ({
    page,
  }) => {
    await page.goto('/a/circulares/');
    await expect(page.getByText('24 documentos').filter({ visible: true })).toBeVisible();
    await expect(page.locator(telon)).toHaveCount(0);
    await page.goto('/a/circulares/?filtros=1');
    await page.getByLabel('Semestre').selectOption('6');
    await expect(page).toHaveURL(/semestre=6/);
    await expect(page.locator(telon)).toHaveCount(0);

    await page.getByRole('link', { name: 'Manuales', exact: true }).click();
    await expect(page).toHaveURL(/manuales/);
    await expect(page.locator(telon)).toHaveCount(1);
    await page.getByRole('link', { name: NOMBRES.b }).click();
    await expect(page.locator(`[data-propuesta=b] ${telon}`)).toHaveCount(1);
  });

  test('con movimiento reducido no hay telón ni desplazamientos', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/a/circulares/');
    await page.getByRole('link', { name: 'Manuales', exact: true }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Manuales y normativa' }),
    ).toBeVisible();
    await expect(page.locator(telon)).toBeHidden();
    const conDesplazamiento = await page.evaluate(
      () =>
        [...document.querySelectorAll('*')].filter(
          (elemento) =>
            /transform|translate|width|height|all/.test(
              getComputedStyle(elemento).transitionProperty,
            ) && getComputedStyle(elemento).transitionDuration !== '0s',
        ).length,
    );
    expect(conDesplazamiento).toBe(0);
  });
});

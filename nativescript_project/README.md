# Proyecto: NativeScript + Angular (Drawer Navigation) - Entrega

**IMPORTANTE:** No puedo hospedar el repositorio en GitHub por ti. He generado un proyecto listo para subir.  
Descarga el zip, verifica localmente y luego crea un repositorio en GitHub y sube el código con los comandos que indico más abajo.

## Qué incluye este proyecto (cumple la consigna)
1. Proyecto basado en template `template-drawer-navigation-ng` (estructura y enrutado modular en `app/features`).  
2. **Dos componentes nuevos**: `CompAComponent` y `CompBComponent` en `app/features/new-feature/components/`.  
3. **Nuevo módulo** creado: `app/features/new-feature/new-feature.module.ts`.  
4. **Submódulo de ruteo**: `app/features/new-feature/new-feature-routing.module.ts`.  
5. Navegación integrada al SideDrawer: comprobable en `app/app.component.html` (botones con `nsRouterLink`).  
6. **Servicio global** `app/services/global.service.ts` (providedIn: 'root').  
7. Vista con `ngFor` en `CompAComponent`.  
8. Estilos específicos por plataforma: `comp-a.component.android.css` y `comp-a.component.ios.css`.  
9. Ícono de ejemplo en `App_Resources/Android/ic_launcher.png` y `App_Resources/iOS/AppIcon.appiconset/icon.png`.  
10. Código que asigna un valor solo en Android en `comp-b.component.ts` (usa `isAndroid`).

## Cómo usar
1. Descarga y extrae el zip `nativescript_project.zip`.
2. Desde la carpeta del proyecto:
```bash
npm install
# Ejecuta en emulador (necesitas NativeScript CLI configurado)
ns run android
# o
ns run ios
```

## Cómo crear el repo y subir (ejemplo)
```bash
git init
git add .
git commit -m "Entrega: proyecto NativeScript - drawer + features"
# crea un repo en GitHub y reemplaza URL abajo
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git branch -M main
git push -u origin main
```

**Cuando hayas creado el repo**, copia la URL (por ejemplo `https://github.com/tu_usuario/tu_repo`) y pégala en la entrega de tu actividad.

## Archivos clave
- `app/features/new-feature/new-feature.module.ts`
- `app/features/new-feature/new-feature-routing.module.ts`
- `app/features/new-feature/components/comp-a/*`
- `app/features/new-feature/components/comp-b/*`
- `app/services/global.service.ts`
- `App_Resources/*` (íconos)
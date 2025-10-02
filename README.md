# Playwright con Patrón Screenplay

Este proyecto implementa pruebas automatizadas usando Playwright con el patrón Screenplay, proporcionando una estructura clara y mantenible para las pruebas E2E.

## Diagramas

### Diagrama de Componentes
```mermaid
flowchart LR
    Test-->Actor
    Actor-->Task
    Task-->Ability
    Task-->Strategy
    Ability-->Page
    Strategy-->Page
```



### Diagrama de Flujo de Ejecución
```mermaid
sequenceDiagram
    participant Test as Test
    participant User as Usuario
    participant Login as Login
    participant UI as UI
    participant API as API
    participant Web as Web

    Test->>User: crear usuario con habilidades
    Note right of User: Usuario puede navegar web
    User->>Login: iniciar sesión
    
    alt Login por UI
        Login->>UI: usar interfaz web
        UI->>Web: navegar a /login
        UI->>Web: llenar formulario
        UI->>Web: hacer clic en submit
        Web-->>UI: ok
    else Login por API
        Login->>API: usar API
        API->>Web: POST /api/login
        Web-->>API: ok 200
    end
    
    Web-->>Login: login exitoso
    Login-->>User: sesión iniciada
    User-->>Test: prueba completada
```
```


## Instalación

```bash
# Instalar dependencias
pnpm install
```

## Comandos Disponibles

```bash
# Ejecutar todos los tests
pnpm test

# Ejecutar tests con UI visible
pnpm test:headed

# Ejecutar tests con UI de Playwright
pnpm test:ui

# Verificar tipos
pnpm type-check

# Formatear código
pnpm format
```

## Estructura del Proyecto

```
src/
├── screenplay/               # Patrón Screenplay
│   ├── actor.ts             # Actor que realiza las acciones
│   ├── abilities/           # Habilidades del actor
│   │   └── browseTheWeb.ts  # Habilidad para navegar web
│   └── tasks/              # Tareas que puede realizar el actor
│       └── login.ts        # Tarea de login
├── factories/              # Factories para datos de prueba
│   └── userFactory.ts      # Crear usuarios de prueba
├── strategies/             # Estrategias de implementación
│   ├── loginStrategy.ts    # Interfaz de estrategia
│   └── strategies/         # Implementaciones
│       ├── byApi.ts        # Login por API
│       └── byUI.ts         # Login por UI
└── utils/                 # Utilidades generales
```

## Guía de Uso

### 1. Estructura de los Tests

```typescript
// tests/login.spec.ts
import { test } from '@playwright/test';
import { Actor } from '../src/screenplay/actor';
import { BrowseTheWeb } from '../src/screenplay/abilities/browseTheWeb';
import { Login } from '../src/screenplay/tasks/login';
import { UserFactory } from '../src/factories/userFactory';

test('usuario puede iniciar sesión', async ({ page }) => {
    // 1. Crear el actor con la habilidad de navegar
    const actor = Actor.create(BrowseTheWeb.using(page));
    
    // 2. Crear datos de prueba
    const testUser = UserFactory.create('user');
    
    // 3. Ejecutar la tarea
    await actor.attemptsTo(
        Login.withCredentials(testUser.username, testUser.password)
    );
});
```

### 2. Crear Nuevas Pruebas

Para añadir nuevas pruebas, sigue estos pasos:

1. Crea una nueva tarea en `src/screenplay/tasks/`
2. Define las acciones necesarias en `src/screenplay/abilities/`
3. Si necesitas datos de prueba, crea un factory
4. Escribe el test usando el patrón Actor

### 3. Ejemplo de Nueva Tarea

```typescript
// src/screenplay/tasks/search.ts
export const Search = {
    forProduct: (productName: string) =>
        async (ability: BrowseTheWeb) => {
            await ability.fill('#search', productName);
            await ability.click('#search-button');
        }
};
```

## Mejores Prácticas

1. **Datos de Prueba**
   - Usa factories para generar datos de prueba
   - Mantén los datos de prueba aislados y fáciles de mantener

2. **Organización del Código**
   - Separa la lógica en tareas pequeñas y reutilizables
   - Mantén las abilities enfocadas en acciones básicas
   - Usa estrategias para flexibilidad entre UI/API

3. **Mantenibilidad**
   - Documenta los cambios importantes
   - Sigue las convenciones de nomenclatura
   - Mantén las pruebas independientes entre sí


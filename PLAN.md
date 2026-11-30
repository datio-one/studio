Ich würde die Umsetzung der App Shell in **acht aufeinander aufbauende Schritte** unterteilen. Dabei bauen wir zuerst die konfigurierbare Grundlage und anschließend die sichtbare Oberfläche.

Das Ziel ist keine klassische Admin-Oberfläche mit fest definierten Menüpunkten, sondern ein eigenständiges, wiederverwendbares Data Studio, dessen Erscheinungsbild, Navigation und Funktionsumfang konfigurierbar sind.

## **1. Zielarchitektur**

Die App Shell kennt weder konkrete Datio-Datasets noch deren Datenstruktur. Sie stellt lediglich den Rahmen bereit, in dem diese angezeigt werden.

## **2. Visuelles Ziel**

[GitHub - arhamkhnz/next-shadcn-admin-dashboard: Modern Admin Dashboard Template built with Shadcn UI and Next.js 16](https://images.openai.com/static-rsc-4/KGCg0d7mKOkSgNuDp5P1PzOTlIimgiyLfN-HFvGOGko3NHXG7T3yJix8OBKZzW0Aozo85vns6lPEqd0nIqq24AKdQx6mrfByw1eDom2sKfxGfcgad8ta_BZZiihvjgsrfvaQCPOwXU0tPA-5Y_R-Wo7sVNGdAkcISaqd-zokRqI?purpose=inline)

[Shadcn Studio - Shadcn UI Components, Blocks & Templates](https://images.openai.com/static-rsc-4/XLoElv-jndDhytEcdR0PIZMWuKPv6NqB96GeZnYg32ywTPjgo08ImDFcKOA2BXbm0uA_a2Fm8owzwaXysUpH3ryzhB_crGzbca5cv6_neknjGV6M-Fcn-PEKQcjUAUwg6q7QkBPlO6tOInl5k16Y0pg7HZU3Fa_48rVQUn_qpjo?purpose=inline)

[Shadcn Admin Kit | Showcase | TanStack](https://images.openai.com/static-rsc-4/Hftur21kKgvlTl_p58LFOjnjgQxmuqYZ2fNkbf5TO8cyUztovKjFwbz5-3L2AhonadGSJ7tXtWO2b7-SmxwqV44Z3b_9XFYsTmXUSN1OTvJAOR_hW0PLdMxYHN928rnC0-FqV3YCSRewQ7Lj4mpwkIyjGk0GKQuyiLm5t9Uh-PQ?purpose=inline)

10

Wir orientieren uns an Studio Admin und shadcn-admin, entwickeln aber unsere eigene generische Application Shell.

Folgende Layoutoptionen würde ich perspektivisch unterstützen:

Standard Sidebar

Collapsed Sidebar

Floating Sidebar

Horizontal Navigation

Für die erste Version reicht eine Standard Sidebar mit Collapse-Funktion. Die Architektur soll weitere Varianten ermöglichen, ohne diese bereits implementieren zu müssen.

## **3. Implementation Roadmap**

## **Implementation Checklist**

0 / 49

### **1. Studio Configuration**

0/6

Das zentrale Konfigurationsmodell definieren.

TypeScript configuration model

Default Studio configuration

Branding configuration

Theme configuration

Layout configuration

Configuration validation

### **2. Studio Context**

0/6

Definieren, welche Inhalte im Studio verfügbar sind.

TypeScript context model

Data source definitions

Resource definitions

View definitions

Navigation groups and items

Example Studio context

### **3. Branding and Theming**

0/6

Datio als austauschbares Default-Preset integrieren.

Datio brand assets

Semantic CSS variables

Light and dark mode

Typography

Logo and favicon handling

Custom branding support

### **4. Configuration Loader**

0/5

Konfiguration unabhängig von ihrer Herkunft laden.

Build-time configuration

Runtime configuration

Default values and overrides

Configuration validation

Loading and error states

### **5. Studio Providers**

0/5

Konfiguration und Kontext zentral bereitstellen.

Studio Configuration Provider

Studio Context Provider

Theme Provider

User preferences

React hooks

### **6. Dynamic Navigation**

0/6

Navigation vollständig aus dem aktiven Kontext erzeugen.

Navigation groups

Nested navigation items

Dynamic icons

Active route detection

Context-dependent navigation

TanStack Router integration

### **7. Application Shell**

0/9

Die eigentliche Benutzeroberfläche implementieren.

Application layout

Application header

Collapsible sidebar

Breadcrumbs

Main content area

Theme switcher

Layout customizer

Responsive layout

Full-width data views

### **8. Generic Resource Routing**

0/6

Ressourcen ohne individuelle Routendateien zugänglich machen.

Generic resource routes

Generic view routes

Resource resolution from context

Invalid resource handling

DataTable integration

Example resource views

&#x20;Copy roadmap as Markdown

## **4. Vorgeschlagene Verzeichnisstruktur**

Wir behalten unsere bestehende Vite- und TanStack-Router-Struktur bei und erweitern sie schrittweise.

&#x20;**src/**

assets/

branding/datio/

components/

ui/

shell/

navigation/

data-table.tsx

config/

studio.config.ts

studio.defaults.ts

context/

studio.context.ts

providers/

configuration-provider.tsx

context-provider.tsx

theme-provider.tsx

hooks/

lib/

configuration/

navigation/

resources/

types/

configuration.ts

context.ts

resource.ts

navigation.ts

routes/

\_\_root.tsx

index.tsx

styles/

themes/

index.css

main.tsx

Das ist zunächst eine Zielstruktur. Wir erstellen die Verzeichnisse und Dateien erst, wenn wir sie tatsächlich benötigen.

## **5. Technische Entscheidungen**

| Bereich              | Umsetzung                          |
| -------------------- | ---------------------------------- |
| UI Primitives        | Base UI                            |
| Design System        | shadcn/ui Nova                     |
| Advanced Components  | ReUI und Dice UI (FOSS)            |
| Icons                | Lucide                             |
| Design Tokens        | CSS Custom Properties              |
| Default Branding     | Datio Brand                        |
| Configuration State  | React Context                      |
| Server State         | TanStack Query                     |
| Routing              | TanStack Router                    |
| User Preferences     | Local Storage                      |
| Configuration Format | JSON-kompatibles TypeScript-Modell |
| Validation           | Noch festzulegen                   |

TanStack Store und TanStack DB würde ich bewusst noch nicht integrieren. Erst wenn wir einen konkreten Anwendungsfall dafür haben.

## **6. Abgrenzung der ersten Version**

Die erste App Shell soll bereits ohne eine funktionierende API nutzbar und testbar sein. Wir verwenden dafür eine Beispielkonfiguration, einen Beispielkontext und unsere bestehende virtualisierte DataTable.

OpenAPI Discovery, Schema-driven Rendering, Orval, API-Authentifizierung, komplexe Datenexploration und Visualisierungen folgen anschließend.

Die vorgeschlagenen Layoutvarianten, Dateinamen und State-Management-Entscheidungen sind noch nicht verbindlich. Auch die konkreten Datio-Brand-Assets und die Lizenzierung der Designreferenzen müssen wir vor einer Übernahme prüfen.

**Ich würde jetzt mit Schritt 1 – Studio Configuration – beginnen.** Dabei definieren wir zunächst das vollständige Konfigurationsmodell und überlegen, welche Eigenschaften ein Studio-Administrator vorgeben und welche ein Anwender individuell überschreiben darf.
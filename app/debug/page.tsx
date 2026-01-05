"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ModeToggle } from "@/components/ThemeToggle";
import { 
  Terminal, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  Zap,
  Shield,
  Code2,
  Rocket
} from "lucide-react";

export default function DebugPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🔧 Debug - Componentes</h1>
          <ModeToggle />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-12">
        
        {/* SECCIÓN: Paleta de Colores */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🎨 Paleta de Colores</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-6 space-y-2">
              <div className="w-full h-20 rounded-lg" style={{backgroundColor: 'var(--primary)'}}></div>
              <p className="font-semibold">Primary</p>
              <code className="text-xs text-text-secondary">var(--primary)</code>
            </Card>
            <Card className="p-6 space-y-2">
              <div className="w-full h-20 rounded-lg" style={{backgroundColor: 'var(--secondary)'}}></div>
              <p className="font-semibold">Secondary</p>
              <code className="text-xs text-text-secondary">var(--secondary)</code>
            </Card>
            <Card className="p-6 space-y-2">
              <div className="w-full h-20 rounded-lg" style={{backgroundColor: 'var(--background)'}}></div>
              <p className="font-semibold">Background</p>
              <code className="text-xs text-text-secondary">var(--background)</code>
            </Card>
            <Card className="p-6 space-y-2">
              <div className="w-full h-20 rounded-lg" style={{backgroundColor: 'var(--surface)'}}></div>
              <p className="font-semibold">Surface</p>
              <code className="text-xs text-text-secondary">var(--surface)</code>
            </Card>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Botones Personalizados */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🔘 Botones Personalizados (CSS)</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Primary Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">Normal</button>
                <button className="btn-primary btn-sm">Small</button>
                <button className="btn-primary btn-lg">Large</button>
                <button className="btn-primary" disabled>Disabled</button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Secondary Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn-secondary">Normal</button>
                <button className="btn-secondary btn-sm">Small</button>
                <button className="btn-secondary btn-lg">Large</button>
                <button className="btn-secondary" disabled>Disabled</button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Outline Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn-outline">Normal</button>
                <button className="btn-outline btn-sm">Small</button>
                <button className="btn-outline btn-lg">Large</button>
                <button className="btn-outline" disabled>Disabled</button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Full Width</h3>
              <button className="btn-primary btn-block">Full Width Button</button>
            </div>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Botones Shadcn */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🎯 Botones Shadcn</h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Zap className="h-4 w-4" /></Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button disabled>Disabled</Button>
              <Button>
                <Rocket className="mr-2 h-4 w-4" />
                With Icon
              </Button>
            </div>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Cards */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🗂️ Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Code2 className="h-6 w-6" style={{color: 'var(--primary)'}} />
                </div>
                <h3 className="text-xl font-bold">Card Simple</h3>
              </div>
              <p className="text-text-secondary">
                Esta es una card básica con contenido. Perfecto para mostrar información.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <Shield className="h-6 w-6" style={{color: 'var(--secondary)'}} />
                </div>
                <h3 className="text-xl font-bold">Card Hover</h3>
              </div>
              <p className="text-text-secondary">
                Esta card tiene efecto hover. Prueba pasar el cursor por encima.
              </p>
            </Card>

            <Card className="p-6 border-2" style={{borderColor: 'var(--primary)'}}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Terminal className="h-6 w-6" style={{color: 'var(--primary)'}} />
                </div>
                <h3 className="text-xl font-bold">Card Destacada</h3>
              </div>
              <p className="text-text-secondary">
                Esta card tiene un borde de color primary para destacar.
              </p>
            </Card>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Badges */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🏷️ Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge className="bg-primary text-white">Custom Primary</Badge>
            <Badge className="bg-secondary text-white">Custom Secondary</Badge>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Alerts */}
        <section>
          <h2 className="text-3xl font-bold mb-6">⚠️ Alerts</h2>
          <div className="space-y-4">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Default Alert</AlertTitle>
              <AlertDescription>
                Esta es una alerta por defecto con información importante.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Algo salió mal. Por favor verifica los datos ingresados.
              </AlertDescription>
            </Alert>

            <Alert className="border-green-500 text-green-600 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>
                ¡Operación completada exitosamente!
              </AlertDescription>
            </Alert>

            <Alert style={{borderColor: 'var(--primary)', color: 'var(--primary)'}}>
              <Info className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>
                Esta es una alerta informativa con el color primary.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Tabs */}
        <section>
          <h2 className="text-3xl font-bold mb-6">📑 Tabs</h2>
          <Tabs defaultValue="account" className="w-full">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-2">Account Information</h3>
                <p className="text-text-secondary">
                  Aquí puedes gestionar tu información de cuenta.
                </p>
              </Card>
            </TabsContent>
            <TabsContent value="password" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-2">Password Settings</h3>
                <p className="text-text-secondary">
                  Cambia tu contraseña y configuraciones de seguridad.
                </p>
              </Card>
            </TabsContent>
            <TabsContent value="settings" className="space-y-4">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-2">General Settings</h3>
                <p className="text-text-secondary">
                  Configura las preferencias generales de la aplicación.
                </p>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* SECCIÓN: Typography */}
        <section>
          <h2 className="text-3xl font-bold mb-6">📝 Typography</h2>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Heading 1</h1>
            <h2 className="text-3xl font-bold">Heading 2</h2>
            <h3 className="text-2xl font-bold">Heading 3</h3>
            <h4 className="text-xl font-bold">Heading 4</h4>
            <p className="text-base">
              Este es un párrafo normal con <strong>texto en negrita</strong> y <em>texto en cursiva</em>.
            </p>
            <p className="text-text-secondary">
              Este es un párrafo con color secondary para texto menos importante.
            </p>
            <code className="bg-surface px-2 py-1 rounded text-sm" style={{color: 'var(--primary)'}}>
              const code = "inline code example";
            </code>
            <pre className="bg-surface p-4 rounded-lg overflow-x-auto">
              <code>
{`function example() {
  console.log("Code block example");
  return true;
}`}
              </code>
            </pre>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Links */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🔗 Links</h2>
          <div className="space-y-4">
            <div>
              <a href="#" className="text-lg">Link por defecto</a>
            </div>
            <div>
              <a href="#" className="link-button">Link con estilo de botón</a>
            </div>
            <div className="flex gap-4">
              <a href="#">Link 1</a>
              <a href="#">Link 2</a>
              <a href="#">Link 3</a>
            </div>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Switches y Controles */}
        <section>
          <h2 className="text-3xl font-bold mb-6">🎛️ Controles</h2>
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">Notificaciones</h4>
                  <p className="text-sm text-text-secondary">Recibe notificaciones por email</p>
                </div>
                <Switch />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">Modo Privado</h4>
                  <p className="text-sm text-text-secondary">Oculta tu perfil público</p>
                </div>
                <Switch />
              </div>
            </Card>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Gradientes y Animaciones */}
        <section>
          <h2 className="text-3xl font-bold mb-6">✨ Gradientes y Animaciones</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Texto con{" "}
                <span className="bg-linear-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
                  gradiente animado
                </span>
              </h3>
            </div>
            <Card className="p-8 bg-linear-to-br from-primary/10 to-secondary/10">
              <h3 className="text-xl font-bold mb-2">Card con gradiente de fondo</h3>
              <p className="text-text-secondary">
                Esta card utiliza un gradiente suave en el fondo.
              </p>
            </Card>
          </div>
        </section>

        <Separator />

        {/* SECCIÓN: Grid Layouts */}
        <section>
          <h2 className="text-3xl font-bold mb-6">📐 Grid Layouts</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <Card key={num} className="p-6 text-center">
                <p className="text-2xl font-bold" style={{color: 'var(--primary)'}}>
                  {num}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="text-center py-8 text-text-secondary">
          <p>Debug Page - Todos los componentes disponibles</p>
        </div>
      </div>
    </div>
  );
}
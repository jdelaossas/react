import { Button } from "@/components/base/buttons/button";
import { Badge } from "@/components/base/badges/badges";
import { Toggle } from "@/components/base/toggle/toggle";
import { UntitledLogo } from "@/components/foundations/logo/untitledui-logo";

export default function App() {
    return (
        <div className="bg-primary min-h-screen p-8">
            <div className="mx-auto max-w-4xl space-y-8">
                <header className="flex items-center gap-4">
                    <UntitledLogo className="h-8" />
                    <h1 className="text-primary text-2xl font-semibold">
                        Component Preview
                    </h1>
                </header>

                <section className="space-y-4">
                    <h2 className="text-secondary text-lg font-medium">Buttons</h2>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button color="primary">Primary</Button>
                        <Button color="secondary">Secondary</Button>
                        <Button color="tertiary">Tertiary</Button>
                        <Button color="primary-destructive">Destructive</Button>
                        <Button color="link-color">Link</Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button size="sm">Small</Button>
                        <Button size="md">Medium</Button>
                        <Button size="lg">Large</Button>
                        <Button size="xl">Extra Large</Button>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-secondary text-lg font-medium">Badges</h2>
                    <div className="flex flex-wrap items-center gap-4">
                        <Badge color="gray">Gray</Badge>
                        <Badge color="brand">Brand</Badge>
                        <Badge color="error">Error</Badge>
                        <Badge color="warning">Warning</Badge>
                        <Badge color="success">Success</Badge>
                    </div>
                </section>

                <section className="space-y-4">
                    <h2 className="text-secondary text-lg font-medium">Toggle</h2>
                    <div className="flex items-center gap-4">
                        <Toggle />
                        <Toggle size="md" />
                        <Toggle size="lg" />
                    </div>
                </section>

                <footer className="text-tertiary border-t border-primary pt-8 text-sm">
                    <p>
                        For full component documentation, run{" "}
                        <code className="bg-secondary rounded px-1.5 py-0.5">
                            npm run storybook
                        </code>{" "}
                        and visit{" "}
                        <a
                            href="http://localhost:6006"
                            className="text-brand-secondary underline"
                        >
                            localhost:6006
                        </a>
                    </p>
                </footer>
            </div>
        </div>
    );
}

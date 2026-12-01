/** React 18 ne type pas encore l'attribut « inert » : on le passe en chaîne vide. */
export const inertProps = (open: boolean) => (open ? {} : ({ inert: '' } as Record<string, string>));

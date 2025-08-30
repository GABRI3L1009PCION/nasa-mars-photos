export const theme = {
    colors: {
        // Fondo general y superficies
        bg: '#0a0a10',
        card: '#10162f',
        surface: '#171e3f',
        border: '#242b59',

        // Texto
        text: '#eaf2ff',
        subtext: '#c0c6e9',

        // Paleta acento (ámbar/marte)
        primary: '#ffb703', // botones / llamadas a la acción
        accent: '#fb8500',  // badges / detalles
        danger: '#ff6b6b',

        // Header
        header: '#0e1224',
        headerText: '#eaf2ff',
    },
    radius: { md: 16, lg: 24, xl: 32 },
    spacing: (n) => 8 * n,
};
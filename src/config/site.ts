/**
 * Configuração central do site.
 * Todos os dados de contato ficam aqui. Ajuste sem precisar mexer nos componentes.
 */
export const site = {
  brand: 'DELUXCAR',
  slogan: 'FUNILARIA E PINTURA',
  logo: '/logo-deluxcar.png',
  // Comparador: mesma foto, com tratamento de pintura danificada no "antes".
  beforeAfter: {
    before: '/images/before-after-before.jpg',
    after: '/images/before-after.jpg',
  },
  description:
    'A DELUXCAR trabalha com funilaria e pintura automotiva, buscando entregar qualidade, atenção aos detalhes e um acabamento que valoriza cada veículo.',

  whatsapp: {
    // Somente dígitos, com DDI. Deixe vazio para desativar os links e direcionar ao #contato.
    number: '5562992380125',
    message: 'Olá! Conheci a DELUXCAR pelo site e gostaria de solicitar um orçamento.',
  },

  contact: {
    phoneLabel: '+55 (62) 99238-0125',
    address: 'Rua Santa Rosa, Qd. 35, Lt. 02, Setor Maysa 1, Trindade - GO, CEP 75380-331',
    // Texto provisório explícito. Substitua pelo horário real quando confirmado.
    hours: 'A definir',
    instagramLabel: '@delux_car_oficial',
    instagramUrl: 'https://www.instagram.com/delux_car_oficial/',
  },

  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre nós', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Contato', href: '#contato' },
  ],
  developer: {
    name: 'Projetos Disruptivos',
    url: 'https://projetosdisruptivos.com.br/',
  },
} as const

export function whatsappUrl(message: string = site.whatsapp.message): string {
  const number = site.whatsapp.number.replace(/\D/g, '')
  if (!number) return '#contato'
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function mapsUrl(address: string = site.contact.address): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export function mapsEmbedUrl(address: string = site.contact.address): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
}

# DFA Nasi Ayam Kampus Simulator

Aplikasi web interaktif untuk simulasi Deterministic Finite Automata (DFA) dengan tema pemesanan Nasi Ayam Kampus.

## Tentang Project

Simulator ini mendemonstrasikan konsep DFA melalui proses pemesanan makanan yang interaktif. Pengguna memasukkan simbol input (a-j) yang merepresentasikan langkah-langkah pemesanan:
- **a**: Uang Valid
- **b**: Ayam Goreng
- **c**: Ayam Bakar
- **d**: Sambal Merah
- **e**: Sambal Hijau
- **f**: Sambal Rawit
- **g**: Es Teh
- **h**: Air Mineral
- **i**: Es Jeruk
- **j**: Konfirmasi

## Fitur

- ✅ Visualisasi DFA dengan diagram interaktif
- ✅ Input panel dengan tombol untuk setiap simbol
- ✅ Log viewer untuk melacak transisi state
- ✅ UI modern dan responsif
- ✅ Animasi smooth pada perubahan state

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules + Global CSS
- **Testing**: Vitest + fast-check
- **Font**: Inter (Google Fonts)

## Instalasi

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Struktur Project

```
src/
├── app/
│   ├── page.js              # Landing page
│   ├── layout.js            # Root layout
│   ├── globals.css          # Global styles
│   └── dfa/
│       ├── page.js          # Main simulator page
│       └── dfa.module.css   # DFA page styles
├── components/
│   ├── InputPanel.jsx       # Input buttons component
│   ├── StateVisualizer.jsx  # DFA diagram component
│   └── LogViewer.jsx        # Log history component
└── lib/
    └── dfaMachine.js        # DFA logic
```

## Aturan DFA

### States
- **q0**: Belum input uang
- **q1**: Setelah memasukkan uang valid
- **q2**: Setelah memilih ayam
- **q3**: Setelah memilih sambal
- **q4**: Setelah memilih minuman
- **qAccept**: Pesanan valid
- **qReject**: Input salah

### Transisi
- q0 —a→ q1
- q1 —b/c→ q2
- q2 —d/e/f→ q3
- q3 —g/h/i→ q4
- q4 —j→ qAccept
- Input lainnya → qReject

## Development

Project ini dikembangkan menggunakan metodologi Spec-Driven Development dengan:
- Requirements document
- Design document dengan correctness properties
- Implementation tasks dengan comprehensive testing

## License

MIT

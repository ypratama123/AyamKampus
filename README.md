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

### Diagram DFA

```mermaid
stateDiagram-v2
    [*] --> q0

    q0 --> q1: a (UANG)
    q0 --> qReject: b,c,d,e,f,g,h,i,j

    q1 --> q2: b (AYAM_GORENG)
    q1 --> q2: c (AYAM_BAKAR)
    q1 --> qReject: a,d,e,f,g,h,i,j

    q2 --> q3: d (SAMBAL_MERAH)
    q2 --> q3: e (SAMBAL_HIJAU)
    q2 --> q3: f (SAMBAL_RAWIT)
    q2 --> qReject: a,b,c,g,h,i,j

    q3 --> q4: g (ES_TEH)
    q3 --> q4: h (AIR_MINERAL)
    q3 --> q4: i (ES_JERUK)
    q3 --> qReject: a,b,c,d,e,f,j

    q4 --> qAccept: j (KONFIRMASI)
    q4 --> qReject: a,b,c,d,e,f,g,h,i

    qAccept --> [*]

    qReject --> qReject: a,b,c,d,e,f,g,h,i,j
    
    note right of q0
        START
        Menunggu uang
    end note

    note right of q1
        Uang masuk
        Pilih ayam
    end note
    
    note right of q2
        Ayam terpilih
        Pilih sambal
    end note

    note right of q3
        Sambal terpilih
        Pilih minuman
    end note

    note right of q4
        Minuman terpilih
        Konfirmasi pesanan
    end note

    note right of qAccept
        ACCEPT
        Pesanan valid
    end note

    note right of qReject
        REJECT
        Input tidak valid
        (Sink state)
    end note
```

## Development

Project ini dikembangkan menggunakan metodologi Spec-Driven Development dengan:
- Requirements document
- Design document dengan correctness properties
- Implementation tasks dengan comprehensive testing

## License

MIT

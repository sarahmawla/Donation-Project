import { mockTxHash } from "@/lib/hash";
import type { Campaign } from "@/types/campaign";
import type { Donation } from "@/types/donation";
import type { Milestone } from "@/types/milestone";
import type { Report } from "@/types/report";

const SEPOLIA_CHAIN_ID = 11155111;
const MOCK_CONTRACT = "0xChainHeart000000000000000000000000000001";

const past = (d: number) => new Date(Date.now() - d * 86400000).toISOString();
const future = (d: number) => new Date(Date.now() + d * 86400000).toISOString();

function seedCampaign(
  partial: Omit<
    Campaign,
    "contractAddress" | "creatorWallet" | "chainId" | "status" | "beneficiaryWallet"
  > & {
    beneficiaryWallet: string;
    status?: Campaign["status"];
  },
): Campaign {
  return {
    ...partial,
    beneficiary: partial.beneficiary,
    beneficiaryWallet: partial.beneficiaryWallet,
    contractAddress: `${MOCK_CONTRACT}${partial.id}`,
    creatorWallet: "0x7F4e9aB3c12FD89a4421e9C7b3A1d44eD7c771Aa",
    chainId: SEPOLIA_CHAIN_ID,
    status: partial.status ?? "active",
  };
}

export const seedCampaigns: Campaign[] = [
  seedCampaign({
    id: "c1",
    title: "Bantuan Pendidikan Anak Pelosok",
    description: "Mendukung 200 anak di daerah 3T mendapat akses buku & beasiswa selama 1 tahun.",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80&auto=format&fit=crop",
    target: 50,
    raised: 32.45,
    deadline: future(18),
    beneficiary: "0x9aB3...c12F",
    beneficiaryWallet: "0x9aB3c12FD89a4421e9C7b3A1d44eD7c77101",
    category: "Pendidikan",
  }),
  seedCampaign({
    id: "c2",
    title: "Air Bersih untuk Desa Sumba",
    description:
      "Pembangunan 3 sumur bor dan instalasi pipa untuk 4 dusun yang terdampak kekeringan.",
    image:
      "https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=800&q=80&auto=format&fit=crop",
    target: 25,
    raised: 24.9,
    deadline: future(5),
    beneficiary: "0x44eD...77Aa",
    beneficiaryWallet: "0x44eD7c771Aa4421e9C7b3A1d44eD7c77002",
    category: "Infrastruktur",
  }),
  seedCampaign({
    id: "c3",
    title: "Dapur Umum Korban Gempa",
    description: "Penyediaan 1.500 paket makanan hangat per hari selama 30 hari pasca-bencana.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&auto=format&fit=crop",
    target: 15,
    raised: 6.2,
    deadline: past(2),
    beneficiary: "0x12Bc...8E91",
    beneficiaryWallet: "0x12Bc8E914421e9C7b3A1d44eD7c77003",
    category: "Bencana",
    status: "expired",
  }),
  seedCampaign({
    id: "c4",
    title: "Reboisasi Hutan Mangrove",
    description: "Penanaman 10.000 bibit mangrove untuk mencegah abrasi pantai utara.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80&auto=format&fit=crop",
    target: 40,
    raised: 12.7,
    deadline: future(45),
    beneficiary: "0x77Cf...91Ba",
    beneficiaryWallet: "0x77Cf91Ba4421e9C7b3A1d44eD7c77004",
    category: "Lingkungan",
  }),
];

function seedReport(
  partial: Omit<Report, "ipfsCid" | "verificationStatus" | "status"> & {
    verificationStatus: Report["verificationStatus"];
  },
): Report {
  return {
    ...partial,
    ipfsCid:
      partial.verificationStatus === "Draft" ? null : `Qm${mockTxHash(partial.id).slice(2, 10)}`,
    verificationStatus: partial.verificationStatus,
    status: partial.verificationStatus,
  };
}

export const seedDonations: Donation[] = [
  {
    id: "d1",
    campaignId: "c1",
    donor: "0xA1...e2",
    amount: 1.5,
    txHash: mockTxHash("donation1"),
    blockNumber: 5_821_401,
    status: "confirmed",
    timestamp: past(1),
  },
  {
    id: "d2",
    campaignId: "c2",
    donor: "0xB3...8c",
    amount: 0.75,
    txHash: mockTxHash("donation2"),
    blockNumber: 5_821_388,
    status: "confirmed",
    timestamp: past(2),
  },
  {
    id: "d3",
    campaignId: "c1",
    donor: "0xC9...41",
    amount: 5.0,
    txHash: mockTxHash("donation3"),
    blockNumber: 5_821_350,
    status: "confirmed",
    timestamp: past(3),
  },
  {
    id: "d4",
    campaignId: "c3",
    donor: "0xD2...77",
    amount: 2.2,
    txHash: mockTxHash("donation4"),
    blockNumber: 5_821_200,
    status: "confirmed",
    timestamp: past(4),
  },
  {
    id: "d5",
    campaignId: "c4",
    donor: "0xE7...3b",
    amount: 3.1,
    txHash: mockTxHash("donation5"),
    blockNumber: 5_821_100,
    status: "confirmed",
    timestamp: past(6),
  },
];

export const seedReports: Report[] = [
  seedReport({
    id: "r1",
    campaignId: "c1",
    title: "Pembelian 500 Buku Tulis",
    description: "Pengadaan alat tulis untuk gelombang 1 distribusi.",
    amount: 2.4,
    receiptUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
    verificationStatus: "Verified on Blockchain",
    submittedAt: past(7),
  }),
  seedReport({
    id: "r2",
    campaignId: "c1",
    title: "Honor Pengajar Bulan Pertama",
    description: "Pembayaran honorarium 5 pengajar relawan.",
    amount: 3.0,
    receiptUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=600&q=80",
    verificationStatus: "Pending Verification",
    submittedAt: past(2),
  }),
  seedReport({
    id: "r3",
    campaignId: "c2",
    title: "Survei Lokasi Sumur Bor",
    description: "Biaya survei geolistrik untuk 3 titik calon sumur.",
    amount: 1.2,
    receiptUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&q=80",
    verificationStatus: "Pending Verification",
    submittedAt: past(1),
  }),
  seedReport({
    id: "r4",
    campaignId: "c4",
    title: "Pembibitan Mangrove Tahap 1",
    description: "Pembelian 2.500 bibit + media tanam.",
    amount: 4.5,
    receiptUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80",
    verificationStatus: "Draft",
    submittedAt: past(0),
  }),
];

export const seedMilestones: Milestone[] = [
  {
    id: "m1",
    title: "Tahap 1 — Pengadaan Buku & ATK",
    description: "Distribusi awal ke 8 sekolah pilot.",
    amount: 8,
    status: "completed",
    date: past(10),
  },
  {
    id: "m2",
    title: "Tahap 2 — Honor Pengajar Q1",
    description: "Pembayaran honor 5 pengajar relawan.",
    amount: 10,
    status: "in-progress",
    date: past(2),
  },
  {
    id: "m3",
    title: "Tahap 3 — Beasiswa Semester",
    description: "Pencairan beasiswa untuk 80 siswa terpilih.",
    amount: 15,
    status: "upcoming",
    date: future(20),
  },
  {
    id: "m4",
    title: "Tahap 4 — Laporan Akhir Tahun",
    description: "Audit independen & publikasi laporan.",
    amount: 5,
    status: "upcoming",
    date: future(60),
  },
];

export function getInitialStoreState() {
  return {
    campaigns: seedCampaigns,
    donations: seedDonations,
    reports: seedReports,
  };
}

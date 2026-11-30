import { readFile } from "node:fs/promises";
import path from "node:path";
import { SeedDatasetSchema, type SeedDataset } from "@/contracts/member";

export interface MemberRepository {
  load(): Promise<SeedDataset>;
}

const DEFAULT_SEED_PATH = path.join(
  process.cwd(),
  "data",
  "team-members-seed.json",
);

export class JsonSeedMemberRepository implements MemberRepository {
  private readonly filePath: string;

  constructor(filePath?: string) {
    this.filePath =
      filePath ?? process.env.TEAM_SEED_PATH ?? DEFAULT_SEED_PATH;
  }

  async load(): Promise<SeedDataset> {
    const raw = await readFile(this.filePath, "utf-8");
    const parsedJson: unknown = JSON.parse(raw);
    return SeedDatasetSchema.parse(parsedJson);
  }
}

export const defaultMemberRepository: MemberRepository =
  new JsonSeedMemberRepository();

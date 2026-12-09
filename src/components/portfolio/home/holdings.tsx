import { markets } from "@/data/holdings";
import { getClosingQuotes } from "@/lib/taiwan-quotes";
import MarketConsole from "./market-console";

export default async function Holdings() {
  const initialQuotes = await getClosingQuotes(markets[0].positions.map(position => position.ticker));
  return <MarketConsole initialQuotes={initialQuotes} />;
}

// Génère filtered_airports.json à partir de airports.csv (OurAirports, non versionné : voir README)
import fs from "fs"
import path from "path"
import csv from "csv-parser"
import { Airport } from "./types"

const dataDir = path.join(process.cwd(), "app", "utils", "datas")
const inputFilePath = path.join(dataDir, "airports.csv")
const outputFilePath = path.join(dataDir, "filtered_airports.json")

const COMMERCIAL_TYPES = ["large_airport", "medium_airport"]
const airports: Airport[] = []

fs.createReadStream(inputFilePath)
	.pipe(csv())
	.on("data", (row) => {
		// scheduled_service exclut aérodromes privés et bases militaires
		if (
			COMMERCIAL_TYPES.includes(row.type) &&
			row.scheduled_service === "yes" &&
			row.iata_code
		) {
			airports.push({
				iata: row.iata_code,
				lat: parseFloat(row.latitude_deg),
				lon: parseFloat(row.longitude_deg),
			})
		}
	})
	.on("end", () => {
		fs.writeFileSync(outputFilePath, JSON.stringify(airports), "utf8")
		console.log(`${airports.length} airports saved to:`, outputFilePath)
	})
	.on("error", (err) => {
		console.error("Error reading CSV:", err)
	})

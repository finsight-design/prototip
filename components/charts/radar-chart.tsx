"use client"

import {
	PolarAngleAxis,
	PolarGrid,
	PolarRadiusAxis,
	Radar,
	RadarChart,
	ResponsiveContainer,
} from "recharts"

export function ScoreBreakdownRadar({ data }: { data: { axis: string; value: number }[] }) {
	return (
		<div className="h-[230px]">
			<ResponsiveContainer width="100%" height="100%">
				<RadarChart data={data} outerRadius="78%">
					<PolarGrid stroke="#E2E8F0" />
					<PolarAngleAxis
						dataKey="axis"
						tick={({ payload, x, y, textAnchor }) => {
							const item = data.find((d) => d.axis === payload.value)
							return (
								<g>
									<text x={x} y={y - 8} textAnchor={textAnchor} fontSize={11} fill="#475569">
										{payload.value}
									</text>
									<text
										x={x}
										y={y + 6}
										textAnchor={textAnchor}
										fontSize={11}
										fontWeight={700}
										fill="#1B3470"
									>
										{item?.value}
									</text>
								</g>
							)
						}}
					/>
					<PolarRadiusAxis tick={false} axisLine={false} />
					<Radar
						dataKey="value"
						stroke="#16A34A"
						strokeWidth={2}
						fill="#16A34A"
						fillOpacity={0.18}
					/>
				</RadarChart>
			</ResponsiveContainer>
		</div>
	)
}

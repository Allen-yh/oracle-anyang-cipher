import { useState } from 'react';
import { CloudSun } from 'lucide-react';
import { DIVINATION } from '../data/divinationText';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import { getPlainWeatherSummary } from '../utils/geoAndIntent';
import { PyromancyStage } from './PyromancyStage';
import { YarrowStage } from './YarrowStage';

export function DivinationStage({
  lang,
  city,
  weather,
}: {
  lang: LangCode;
  city: CityLocation;
  weather: WeatherSnapshot | null;
}) {
  const [method, setMethod] = useState<'bone' | 'yarrow'>('bone');
  const labels = DIVINATION[lang].modes;
  const weatherSummary = getPlainWeatherSummary(weather, city.name, lang);

  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-4">
        <div className="flex items-start lg:items-center gap-2.5 rounded-xl border border-[#C8A25A]/25 bg-[#121114]/90 px-3.5 py-2.5 text-xs text-[#D7C6A5] lg:flex-1">
          <CloudSun className="mt-0.5 lg:mt-0 h-4 w-4 shrink-0 text-[#FFD97D]" aria-hidden="true" />
          <p className="leading-relaxed">{weatherSummary}</p>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#C8A25A]/25 bg-black/40 p-1 lg:w-[340px] lg:shrink-0">
          {(['bone', 'yarrow'] as const).map((value, index) => (
            <button
              type="button"
              key={value}
              aria-pressed={method === value}
              onClick={() => setMethod(value)}
              className={`min-h-11 rounded-lg px-2 py-1.5 text-xs cursor-pointer ${
                method === value ? 'bg-[#C8A25A]/20 font-semibold text-[#FFD97D]' : 'text-[#C7BBA7]'
              }`}
            >
              {labels[index]}
            </button>
          ))}
        </div>
      </div>

      {method === 'bone' ? (
        <PyromancyStage lang={lang} city={city} weather={weather} />
      ) : (
        <YarrowStage lang={lang} city={city} weather={weather} />
      )}
    </div>
  );
}

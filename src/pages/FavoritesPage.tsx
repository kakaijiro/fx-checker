import FavoriteItem from "@/components/FavoriteItem"
import { useFxRateWithChange } from "@/hooks/useFxRateWithChange"
import type { Favorite } from "@/types"

interface FavoriteRowProps {
  favorite: Favorite
  onRemove: () => void
  onSelect: (from: string, to: string) => void
}

function FavoriteRow({ favorite, onRemove, onSelect }: FavoriteRowProps) {
  const { data, loading } = useFxRateWithChange(favorite.from, favorite.to)
  return (
    <FavoriteItem
      from={favorite.from}
      to={favorite.to}
      rate={data?.rate}
      changePercent={data?.changePercent}
      loading={loading}
      onRemove={onRemove}
      onClick={() => onSelect(favorite.from, favorite.to)}
    />
  )
}

interface FavoritesPageProps {
  favorites: Favorite[]
  onRemove: (from: string, to: string) => void
  onSelect: (from: string, to: string) => void
}

export default function FavoritesPage({
  favorites,
  onRemove,
  onSelect,
}: FavoritesPageProps) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="text-preset-3 text-neutral-200 mb-2">
        {favorites.length} SAVED PAIR{favorites.length !== 1 ? "S" : ""}
      </p>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-preset-3 text-neutral-200">NO FAVORITES YET</p>
          <p className="text-preset-5 text-neutral-400">
            Click FAVORITE in the converter to save a pair
          </p>
        </div>
      ) : (
        favorites.map((fav, i) => (
          <FavoriteRow
            key={`${fav.from}-${fav.to}-${i}`}
            favorite={fav}
            onRemove={() => onRemove(fav.from, fav.to)}
            onSelect={onSelect}
          />
        ))
      )}
    </div>
  )
}

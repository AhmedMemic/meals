import { useLiveQuery } from 'dexie-react-hooks';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Page } from '../components/Page';
import { useToast } from '../components/Toast';
import { addMissingToList, clearHave, setHave } from '../db/actions';
import { db } from '../db/db';
import { formatQty, normalizeKey } from '../lib/units';
import { s } from '../strings';
import css from './MealPage.module.css';

/** One meal: its ingredients as a checklist ("imam") and a button to add what is missing to the list. */
export function MealPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const meal = useLiveQuery(async () => (await db.meals.get(id!)) ?? null, [id]);

  // Opened directly (no history inside the app): go to the meal list.
  const back = () => (location.key === 'default' ? navigate('/jela', { replace: true }) : navigate(-1));
  const backButton = (
    <button type="button" className="icon-btn icon-btn-plain" aria-label={s.common.back} onClick={back}>
      <Icon name="left" />
    </button>
  );

  if (meal === undefined) return null;
  if (meal === null) {
    return (
      <Page title={s.mealEdit.notFound} before={backButton}>
        <p className="muted">{s.mealEdit.notFound}</p>
      </Page>
    );
  }

  const have = new Set(meal.have ?? []);
  const rows = meal.ingredients.map((ing) => ({ ing, key: normalizeKey(ing.name) }));
  const missing = rows.filter((r) => !have.has(r.key)).length;
  const ticked = rows.length - missing;

  async function addMissing() {
    const n = await addMissingToList(meal!.id);
    toast({ text: s.meal.added(n), action: { label: s.tabs.list, run: () => navigate('/lista') } });
  }

  return (
    <Page
      title={meal.name}
      subtitle={[s.kinds[meal.kind], meal.days > 1 ? s.meals.lasts(meal.days) : ''].filter(Boolean).join(' · ')}
      before={backButton}
      actions={
        <Link to={`/jela/${meal.id}/uredi`} className={`icon-btn icon-btn-plain ${css.edit}`} aria-label={s.meal.edit}>
          <Icon name="edit" />
        </Link>
      }
    >
      <section>
        <div className={css.head}>
          <h2 className="section-title">{s.meal.ingredients}</h2>
          {rows.length > 0 && <span className={css.count}>{s.meal.missing(missing, rows.length)}</span>}
        </div>
        {rows.length === 0 ? (
          <p className="muted">{s.meal.noIngredients}</p>
        ) : (
          <>
            <p className={css.hint}>{s.meal.hint}</p>
            <ul className={css.list}>
              {rows.map(({ ing, key }) => {
                const on = have.has(key);
                return (
                  <li key={key} className={on ? css.on : undefined}>
                    <button
                      type="button"
                      className={css.row}
                      aria-pressed={on}
                      aria-label={on ? s.meal.have(ing.name) : s.meal.dontHave(ing.name)}
                      onClick={() => setHave(meal.id, key, !on)}
                    >
                      <span className={css.circle}>{on && <Icon name="check" size={14} />}</span>
                      <span className={css.name}>{ing.name}</span>
                      <span className={css.qty}>{ing.amount === null ? s.meal.some : formatQty(ing)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={css.actions}>
              <button type="button" className="btn btn-primary" disabled={!missing} onClick={addMissing}>
                {s.meal.addMissing(missing)}
              </button>
              {ticked > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => clearHave(meal.id)}>
                  {s.meal.clear}
                </button>
              )}
            </div>
          </>
        )}
      </section>

      {meal.notes && (
        <section>
          <h2 className="section-title">{s.meal.notes}</h2>
          <div className={css.notes}>
            {meal.notes
              .split('\n')
              .filter((line) => line.trim())
              .map((line, i) => (
                <p key={i}>{line}</p>
              ))}
          </div>
        </section>
      )}
    </Page>
  );
}

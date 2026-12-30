import {
  advanceAfterAfterparty,
  advanceAfterCamp,
  advanceAfterEpisode,
  advanceAfterFinals,
  advanceAfterLive,
  advanceAfterMidterm,
  advanceAfterRomance,
  advanceFromCutin,
  chooseEpisodeOption,
  commitWeeklyActions,
  createV13State,
  resolveFinals,
  resolveLive,
  resolveMidterm,
  resolveRomanceChoice,
} from "../../src/game/v13Engine";
import { getWeeklyActionCards } from "../../src/game/v13Events";

export type CheckpointWeek = 4 | 9 | 13;

// Generate real checkpoints so each browser only needs to play the transition.
export function checkpoint(week: CheckpointWeek) {
  let game = createV13State("climax", "hongo_ct", "春風班", 42);
  for (let step = 0; step < 100; step++) {
    if (game.phase === "cutin") game = advanceFromCutin(game);
    else if (game.phase === "choose_actions")
      game = commitWeeklyActions(
        game,
        getWeeklyActionCards(game.week, game.schoolId, game.flags)
          .filter((card) => !card.disabled)
          .slice(0, game.weekActionLimit)
          .map((card) => card.id),
      );
    else if (game.phase === "event_play") {
      const episode = game.activeEpisode!;
      if (episode.choices && !episode.resolved)
        game = chooseEpisodeOption(game, episode.choices[0].id);
      else {
        const next = advanceAfterEpisode(game);
        if (week === 9 && next.week === 10) return game;
        game = next;
      }
    } else if (game.phase === "midterm_ready") {
      game = resolveMidterm(game, 7);
      if (week === 4) return game;
      game = advanceAfterMidterm(game);
    } else if (game.phase === "finals_ready") game = resolveFinals(game, 7);
    else if (game.phase === "finals_result") game = advanceAfterFinals(game);
    else if (game.phase === "live_ready") game = resolveLive(game, 7);
    else if (game.phase === "live_result") game = advanceAfterLive(game);
    else if (game.phase === "afterparty_result")
      game = advanceAfterAfterparty(game);
    else if (game.phase === "camp_result") game = advanceAfterCamp(game);
    else if (game.phase === "romance_choice")
      game = resolveRomanceChoice(game, "confess");
    else if (game.phase === "romance_result") game = advanceAfterRomance(game);
    else if (week === 13 && game.phase === "final_summary") return game;
    else break;
  }
  throw new Error(`Could not generate week ${week} checkpoint`);
}

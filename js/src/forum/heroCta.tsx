import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import WelcomeHero from 'flarum/forum/components/WelcomeHero';
import type Mithril from 'mithril';
import type ItemList from 'flarum/common/utils/ItemList';
import ctaButtons from './ctaButtons';

/**
 * Log In / Sign Up at the end of the welcome banner.
 *
 * On a phone the header folds its own Log In and Sign Up buttons away, so the
 * banner is the first place a guest can see them. The banner already carries
 * the forum's own title and message, so only the buttons go in.
 */
export default function addHeroCta() {
  extend(WelcomeHero.prototype, 'contentItems', function (items: ItemList<Mithril.Children>) {
    if (!app.forum.attribute<boolean>('guestCtaShowHeroCta')) return;

    items.add('guest-cta', <div className="WelcomeHero-guestCta">{ctaButtons()}</div>, -100);
  });
}

import app from 'flarum/forum/app';
import Button from 'flarum/common/components/Button';
import { openLogIn, openSignUp } from './authModals';

/**
 * The Log In / Sign Up pair, shared by every place the CTA shows up.
 */
export default function ctaButtons() {
  // A forum that has closed registration has nothing to offer but logging in.
  const signUp = app.forum.attribute<boolean>('allowSignUp');

  return (
    <span className="GuestCta-buttons">
      <Button className="Button Button--primary GuestCta-btn GuestCta-btn--login" icon="fas fa-sign-in-alt" onclick={openLogIn}>
        {app.translator.trans('core.forum.header.log_in_link')}
      </Button>
      {signUp && <span className="GuestCta-or">{app.translator.trans('ramon-guest-cta.forum.post_cta.or')}</span>}
      {signUp && (
        <Button className="Button GuestCta-btn GuestCta-btn--signup" icon="fas fa-user-plus" onclick={openSignUp}>
          {app.translator.trans('core.forum.header.sign_up_link')}
        </Button>
      )}
    </span>
  );
}

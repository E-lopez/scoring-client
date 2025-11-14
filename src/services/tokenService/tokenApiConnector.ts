

export default class SurveyApiConnector {
  static readonly lambda_url: string = import.meta.env.VITE_TOKEN_ISSUER_URL;
  static readonly baseUrl: string = this.lambda_url + 'verification_email';

  get currentBaseUrl() {
    return SurveyApiConnector.baseUrl;
  }

  async sendVerificationEmail(payload: { email: string }) {
    try {
      console.log('Sending verification email to:', payload.email, SurveyApiConnector.baseUrl);
      const response = await fetch(`${this.currentBaseUrl}`, {
        headers: {'Content-Type': 'application/json'},
        mode: 'cors',
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw response;
      }
      const json = await response.json();
      return json;
    }
    catch(e: any) {
      console.error('Survey API error:', e);
      const ex = await e.json()
      const errObject = {
        type: ex.name,
        message: ex.message, 
      }
      throw errObject;
    }
  }
}
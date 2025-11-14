import TokenApiConnector from "./tokenApiConnector";


class TokenFacade {
  connector: TokenApiConnector;

  constructor(connector: new () => TokenApiConnector) {
    this.connector = new connector();
  }

  sendVerificationEmail(payload: { email: string }) {
    console.log('TokenFacade: sendVerificationEmail called with payload:', payload);
    return this.connector.sendVerificationEmail(payload);
  }

}

export const TokenService = new TokenFacade(TokenApiConnector);
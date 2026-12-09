package com.wodexplorer2.backend.security;

import com.wodexplorer2.backend.service.GoogleOAuthService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@Component
public class OAuth2AuthenticationSuccessHandler
    implements AuthenticationSuccessHandler {

  private static final Logger LOGGER = LoggerFactory.getLogger(
      OAuth2AuthenticationSuccessHandler.class);

  private final GoogleOAuthService googleOAuthService;
  private final String frontendUrl;

  public OAuth2AuthenticationSuccessHandler(
      GoogleOAuthService googleOAuthService,
      @Value("${app.frontend-url}") String frontendUrl) {

    this.googleOAuthService = googleOAuthService;
    this.frontendUrl = frontendUrl.replaceAll("/+$", "");
    validateFrontendUrl(this.frontendUrl);
  }

  /** La URL debe ser https absoluta o http://localhost (desarrollo local). */
  private static void validateFrontendUrl(String url) {
    URI uri;
    try {
      uri = URI.create(url);
    } catch (IllegalArgumentException exception) {
      throw new IllegalStateException("app.frontend-url no es una URL válida.");
    }
    String host = uri.getHost();
    boolean https = "https".equalsIgnoreCase(uri.getScheme()) && host != null;
    boolean localHttp = "http".equalsIgnoreCase(uri.getScheme())
        && ("localhost".equalsIgnoreCase(host) || "127.0.0.1".equals(host));
    if (!https && !localHttp) {
      throw new IllegalStateException(
          "app.frontend-url debe ser una URL https:// absoluta (o http://localhost en local).");
    }
  }

  @Override
  public void onAuthenticationSuccess(
      HttpServletRequest request,
      HttpServletResponse response,
      Authentication authentication)
      throws IOException, ServletException {

    OAuth2User oauth2User = (OAuth2User) authentication.getPrincipal();

    String providerUserId = oauth2User.getAttribute("sub");
    String email = oauth2User.getAttribute("email");
    Boolean emailVerified = oauth2User.getAttribute("email_verified");
    HttpSession session = request.getSession(false);

    try {
      if (session == null) {
        throw new IllegalStateException("No existe una sesión OAuth activa.");
      }

      String handoff = googleOAuthService.createLoginHandoff(
        providerUserId,
        email,
        emailVerified,
        session.getId());

      response.sendRedirect(
          frontendUrl + "/auth/google/callback?code="
              + URLEncoder.encode(handoff, StandardCharsets.UTF_8));
      LOGGER.info(
          "Google OAuth handoff redirect; targetHost={}",
          URI.create(frontendUrl).getHost());
    } catch (RuntimeException exception) {
      LOGGER.error(
          "Google OAuth handoff creation failed; exceptionType={}",
          exception.getClass().getName(),
          exception);
      response.sendRedirect(frontendUrl + "/auth/google/callback?error=oauth_failed");
    }
  }
}

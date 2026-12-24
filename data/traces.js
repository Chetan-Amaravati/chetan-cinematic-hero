/**
 * Request tracer definitions verified against Aurum Jewellery Store and CareerPilot AI repos.
 * Used by the reusable <RequestTracer /> component on the home page and case studies.
 */

export const traces = {
  'aurum-checkout': {
    id: 'aurum-checkout',
    projectSlug: 'aurum',
    title: 'Place an order',
    subtitle: 'Aurum checkout and Razorpay verification flow',
    disclaimer: 'Simulation of the code path. No live requests are sent.',
    steps: [
      {
        id: 'react-checkout',
        shortLabel: 'React',
        layer: 'Client',
        symbol: 'CheckoutPage.jsx',
        endpoint: 'POST /api/orders/checkout',
        statusCode: '201',
        summary:
          'React sends the shipping form with an Authorization Bearer JWT token.',
      },
      {
        id: 'jwt-filter',
        shortLabel: 'JWT filter',
        layer: 'Security',
        symbol: 'JwtAuthenticationFilter.doFilterInternal',
        endpoint: 'OncePerRequestFilter',
        statusCode: '200',
        summary:
          'Reads the Bearer token, validates it with JwtService, and sets the authenticated user in SecurityContextHolder.',
      },
      {
        id: 'order-controller',
        shortLabel: 'Controller',
        layer: 'Controller',
        symbol: 'OrderController.checkout',
        endpoint: 'POST /api/orders/checkout',
        statusCode: '201',
        summary:
          'Binds the authenticated principal and validates CheckoutRequest fields with Bean Validation.',
      },
      {
        id: 'order-service',
        shortLabel: 'Service',
        layer: 'Service (@Transactional)',
        symbol: 'OrderService.checkout',
        endpoint: 'Transactional boundary',
        statusCode: '—',
        summary:
          'Rejects an empty cart, inactive products, and short stock, and snapshots product name and unit price.',
      },
      {
        id: 'mysql-save',
        shortLabel: 'MySQL',
        layer: 'Persistence',
        symbol: 'OrderRepository.save',
        endpoint: 'orders · order_items',
        statusCode: '—',
        summary:
          'Stores the order in MySQL with OrderStatus.PLACED and PaymentStatus.PENDING.',
      },
      {
        id: 'razorpay-order',
        shortLabel: 'Razorpay',
        layer: 'Payment Gateway',
        symbol: 'RazorpayGatewayService.createOrder',
        endpoint: 'Razorpay Orders SDK',
        statusCode: '—',
        summary:
          'Converts totalAmount to paise on the server and creates the Razorpay order ID.',
      },
      {
        id: 'razorpay-pay',
        shortLabel: 'Shopper pays',
        layer: 'Checkout Modal',
        symbol: 'window.Razorpay (Test Mode)',
        endpoint: 'Razorpay Checkout JS',
        statusCode: '—',
        summary:
          'The shopper completes payment in Razorpay test mode and receives the payment ID and signature.',
      },
      {
        id: 'verify-payment',
        shortLabel: 'Verify',
        layer: 'Verification',
        symbol: 'OrderController.verifyPayment → OrderService.verifyPayment',
        endpoint: 'POST /api/orders/verify-payment',
        statusCode: '200',
        summary:
          'Checks ownership, order ID, and signature, marks the order PAID and CONFIRMED, decrements stock, and clears the cart.',
      },
    ],
    scenarios: [
      {
        id: 'no-token',
        label: 'No token',
        kind: 'error',
        stopStepId: 'jwt-filter',
        statusCode: '401 Unauthorized',
        symbol: 'RestAuthHandlers.commence',
        endpoint: 'POST /api/orders/checkout',
        reason:
          'Missing or invalid Bearer token leaves SecurityContextHolder empty; SecurityConfig invokes RestAuthHandlers to return 401 JSON.',
      },
      {
        id: 'wrong-user',
        label: 'Wrong user',
        kind: 'error',
        stopStepId: 'verify-payment',
        statusCode: '403 Forbidden',
        symbol: 'OrderService.verifyPayment → GlobalExceptionHandler.handleForbidden',
        endpoint: 'POST /api/orders/verify-payment',
        reason:
          'Order belongs to a different user ID; throws AccessDeniedException and returns 403 Forbidden.',
      },
      {
        id: 'bad-signature',
        label: 'Bad signature',
        kind: 'error',
        stopStepId: 'verify-payment',
        statusCode: '400 Bad Request',
        symbol: 'RazorpayGatewayService.verifySignature',
        endpoint: 'POST /api/orders/verify-payment',
        reason:
          'HMAC signature verification fails; throws BadRequestException (400) before payment status or stock changes.',
      },
      {
        id: 'out-of-stock',
        label: 'Out of stock',
        kind: 'error',
        stopStepId: 'verify-payment',
        statusCode: '400 Bad Request · Rollback',
        symbol: 'ProductRepository.decrementStockIfAvailable',
        endpoint: 'POST /api/orders/verify-payment',
        reason:
          'Stock ran out before payment verification (updated != 1); throws BadRequestException (400) and rolls back the @Transactional update.',
      },
      {
        id: 'repeat-verify',
        label: 'Repeat verify',
        kind: 'idempotent',
        stopStepId: 'verify-payment',
        statusCode: '200 OK · Idempotent',
        symbol: 'OrderService.verifyPayment',
        endpoint: 'POST /api/orders/verify-payment',
        reason:
          'Order is already PaymentStatus.PAID; returns OrderResponse immediately without decrementing stock twice or re-clearing the cart.',
      },
    ],
  },

  'careerpilot-match': {
    id: 'careerpilot-match',
    projectSlug: 'careerpilot',
    title: 'Resume against a job description',
    subtitle: 'CareerPilot AI PDF parsing, versioning, and skill-gap match',
    disclaimer: 'Simulation of the code path. No live requests are sent.',
    steps: [
      {
        id: 'react-upload',
        shortLabel: 'React',
        layer: 'Client',
        symbol: 'resumes.ts (uploadResume)',
        endpoint: 'POST /api/resumes/upload',
        statusCode: '201',
        summary:
          'React uploads the selected PDF file using multipart/form-data with the Bearer JWT.',
      },
      {
        id: 'jwt-auth',
        shortLabel: 'JWT auth',
        layer: 'Security',
        symbol: 'security.get_current_user',
        endpoint: 'OAuth2PasswordBearer',
        statusCode: '—',
        summary:
          'Decodes the Bearer JWT and resolves the authenticated User record from PostgreSQL.',
      },
      {
        id: 'pymupdf',
        shortLabel: 'PyMuPDF',
        layer: 'PDF Parser',
        symbol: 'pdf_parser.extract_text_from_pdf_bytes',
        endpoint: 'fitz.open(stream=pdf_bytes)',
        statusCode: '—',
        summary:
          'Validates the .pdf extension and extracts clean raw text from the uploaded PDF bytes.',
      },
      {
        id: 'gemini-parse',
        shortLabel: 'Gemini parse',
        layer: 'AI Extraction',
        symbol: 'gemini_service.parse_resume & review_resume',
        endpoint: 'Google Gemini API',
        statusCode: '—',
        summary:
          'Extracts structured skills, experience, and education and generates a resume review.',
      },
      {
        id: 'postgres-version',
        shortLabel: 'PostgreSQL',
        layer: 'Persistence',
        symbol: 'resumes.upload_resume',
        endpoint: 'resumes table',
        statusCode: '201',
        summary:
          'Saves the new Resume version as active and marks previous resume versions inactive.',
      },
      {
        id: 'match-endpoint',
        shortLabel: 'Match check',
        layer: 'Endpoint & Ownership',
        symbol: 'analysis.match_resume_to_jd',
        endpoint: 'POST /api/analysis/match',
        statusCode: '201',
        summary:
          'Fetches the Resume matching both request.resume_id and current_user.id to enforce ownership.',
      },
      {
        id: 'gemini-match',
        shortLabel: 'Gemini match',
        layer: 'AI Comparison',
        symbol: 'gemini_service.analyze_skill_gap',
        endpoint: 'Google Gemini API',
        statusCode: '—',
        summary:
          'Compares parsed resume skills against the job description to compute compatibility and missing skills.',
      },
      {
        id: 'match-response',
        shortLabel: 'Response',
        layer: 'Response',
        symbol: 'AnalysisResultResponse',
        endpoint: 'POST /api/analysis/match',
        statusCode: '201',
        summary:
          'Saves JobDescription and AnalysisResult in PostgreSQL and returns matching_score, matched_skills, and missing_skills.',
      },
    ],
    scenarios: [
      {
        id: 'not-pdf',
        label: 'Not a PDF',
        kind: 'error',
        stopStepId: 'pymupdf',
        statusCode: '400 Bad Request',
        symbol: 'resumes.upload_resume',
        endpoint: 'POST /api/resumes/upload',
        reason:
          'Filename does not end in .pdf; rejected immediately with HTTP 400 ("Only PDF resume uploads are supported at this time.").',
      },
      {
        id: 'empty-pdf',
        label: 'Unreadable PDF',
        kind: 'error',
        stopStepId: 'pymupdf',
        statusCode: '422 Unprocessable Entity',
        symbol: 'pdf_parser.extract_text_from_pdf_bytes',
        endpoint: 'POST /api/resumes/upload',
        reason:
          'PyMuPDF finds no selectable text or cannot open the stream; raises HTTP 422 before calling Gemini.',
      },
      {
        id: 'wrong-resume',
        label: 'Wrong resume ID',
        kind: 'error',
        stopStepId: 'match-endpoint',
        statusCode: '404 Not Found',
        symbol: 'analysis.match_resume_to_jd',
        endpoint: 'POST /api/analysis/match',
        reason:
          'Resume ID does not belong to current_user.id (or does not exist); raises HTTP 404 ("Resume not found or access denied.").',
      },
      {
        id: 'gemini-failure',
        label: 'Gemini failure',
        kind: 'error',
        stopStepId: 'gemini-match',
        statusCode: '502 Bad Gateway',
        symbol: 'analysis.match_resume_to_jd → gemini_service.analyze_skill_gap',
        endpoint: 'POST /api/analysis/match',
        reason:
          'Gemini request raises an exception during matching; caught and returned as HTTP 502 Bad Gateway.',
      },
    ],
  },
}

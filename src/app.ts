import express from 'express';
import morgan from 'morgan'
import { rateLimit } from 'express-rate-limit'
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import CONSTS from './constants';
import './model-registry';
import errorHandler from './middlewares/error-handler';
import notFoundHandler from './middlewares/not-found-handler';

import userRouter from './routes/user';
import agencieRouter from './routes/agencie';
import blogCategorieRouter from './routes/blog-categorie';
import blogPostRouter from './routes/blog-post';
import blogPostImageRouter from './routes/blog-post-image';
import commentsRouter from './routes/comments';
import contactRequestRouter from './routes/contact-request';
import faqRouter from './routes/faq';
import jobRouter from './routes/job';
import jobApplicationRouter from './routes/job-application';
import jobOfferRouter from './routes/job-offer';
import layoutBindingRouter from './routes/layout-binding';
import mediaRouter from './routes/media';
import menuRouter from './routes/menu';
import menuItemRouter from './routes/menu-item';
import pageRouter from './routes/page';
import permissionRouter from './routes/permission';
import popupRouter from './routes/popup';
import productRouter from './routes/product';
import publicationRouter from './routes/publication';
import regionRouter from './routes/region';
import requestAuditLogRouter from './routes/request-audit-log';
import roleRouter from './routes/role';
import sectionRouter from './routes/section';
import sectionTypeRouter from './routes/section-type';
import serviceRouter from './routes/service';
import userTokenRouter from './routes/user-token';
import authRouter from './routes/auth';

const app = express();

app.use(morgan('combined'));
app.use(rateLimit({
	windowMs: CONSTS.RATE_LIMIT_WONDOW_IN_MUNUTES * 60 * 1000, 
	limit: CONSTS.RATE_LIMIT,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	ipv6Subnet: 56,
}));
app.use(cors({
    origin: '*',
    allowedHeaders: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));
app.use(helmet());
app.use(compression());;
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded());

app.disable('x-powered-by');

app.use(userRouter);
app.use(agencieRouter);
app.use(blogCategorieRouter);
app.use(blogPostRouter);
app.use(blogPostImageRouter);
app.use(commentsRouter);
app.use(contactRequestRouter);
app.use(faqRouter);
app.use(jobRouter);
app.use(jobApplicationRouter);
app.use(jobOfferRouter);
app.use(layoutBindingRouter);
app.use(mediaRouter);
app.use(menuRouter);
app.use(menuItemRouter);
app.use(pageRouter);
app.use(permissionRouter);
app.use(popupRouter);
app.use(productRouter);
app.use(publicationRouter);
app.use(regionRouter);
app.use(requestAuditLogRouter);
app.use(roleRouter);
app.use(sectionRouter);
app.use(sectionTypeRouter);
app.use(serviceRouter);
app.use(userTokenRouter);
app.use(authRouter);

app.use(notFoundHandler)
app.use(errorHandler)

export default app;
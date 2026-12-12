import User from "./models/user"
import UserToken from "./models/user-token"
import RequestAuditLog from "./models/request-audit-log"
import Section from "./models/section"
import Menu from "./models/menu"
import MenuItem from "./models/menu-item"
import BlogPost from "./models/blog-post"
import BlogPostImage from "./models/blog-post-image"
import LayoutBinding from "./models/layout-binding"
import Region from "./models/region"
import Agencie from "./models/agencie"
import Page from "./models/page"
import Popup from "./models/popup"
import Job from "./models/job"
import JobOffer from "./models/job-offer"
import JobApplication from "./models/job-application"



User.hasMany(UserToken, {foreignKey: 'user_id', onDelete: 'CASCADE'})
UserToken.belongsTo(User, {foreignKey: 'user_id', onDelete: 'CASCADE'})

User.hasMany(RequestAuditLog, {foreignKey: 'user_id', onDelete: 'CASCADE'})
RequestAuditLog.belongsTo(User, {foreignKey: 'user_id', onDelete: 'CASCADE'})

Page.hasMany(Section, {foreignKey: 'page_id', onDelete: 'CASCADE'})
Section.belongsTo(Page, {foreignKey: 'page_id', onDelete: 'CASCADE'})

Menu.hasMany(MenuItem, {foreignKey: 'menu_id', onDelete: 'CASCADE'})
MenuItem.belongsTo(Menu, {foreignKey: 'menu_id', onDelete: 'CASCADE'})

User.hasMany(BlogPost, {foreignKey: 'user_id', onDelete: 'CASCADE'})
BlogPost.belongsTo(User, {foreignKey: 'user_id', onDelete: 'CASCADE'})

BlogPost.hasMany(BlogPostImage, {foreignKey: 'blog_post_id', onDelete: 'CASCADE'})
BlogPostImage.belongsTo(BlogPost, {foreignKey: 'blog_post_id', onDelete: 'CASCADE'})

Page.hasMany(LayoutBinding, {foreignKey: 'page_id', onDelete: 'CASCADE'})
LayoutBinding.belongsTo(Page, {foreignKey: 'page_id', onDelete: 'CASCADE'})

Region.hasMany(Agencie, {foreignKey: 'region_id', onDelete: 'CASCADE'})
Agencie.belongsTo(Region, {foreignKey: 'region_id', onDelete: 'CASCADE'})

Page.hasMany(Popup, {foreignKey: 'page_id', onDelete: 'CASCADE'})
Popup.belongsTo(Page, {foreignKey: 'page_id', onDelete: 'CASCADE'})

Job.hasMany(JobOffer, {foreignKey: 'job_id', onDelete: 'CASCADE'})
JobOffer.belongsTo(Job, {foreignKey: 'job_id', onDelete: 'CASCADE'})

JobOffer.hasMany(JobApplication, {foreignKey: 'job_offer_id', onDelete: 'CASCADE'})
JobApplication.belongsTo(JobOffer, {foreignKey: 'job_offer_id', onDelete: 'CASCADE'})


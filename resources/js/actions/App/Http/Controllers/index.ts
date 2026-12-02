import HomePageIndexController from './HomePageIndexController'
import AboutPageIndexController from './AboutPageIndexController'
import TreesPageIndexController from './TreesPageIndexController'
import TreesShowController from './TreesShowController'
import AvailabilityIndexController from './AvailabilityIndexController'
import TestimonialsPageIndexController from './TestimonialsPageIndexController'
import VisitPageIndexController from './VisitPageIndexController'
import PrivacyPolicyPageIndexController from './PrivacyPolicyPageIndexController'
const Controllers = {
    HomePageIndexController: Object.assign(HomePageIndexController, HomePageIndexController),
AboutPageIndexController: Object.assign(AboutPageIndexController, AboutPageIndexController),
TreesPageIndexController: Object.assign(TreesPageIndexController, TreesPageIndexController),
TreesShowController: Object.assign(TreesShowController, TreesShowController),
AvailabilityIndexController: Object.assign(AvailabilityIndexController, AvailabilityIndexController),
TestimonialsPageIndexController: Object.assign(TestimonialsPageIndexController, TestimonialsPageIndexController),
VisitPageIndexController: Object.assign(VisitPageIndexController, VisitPageIndexController),
PrivacyPolicyPageIndexController: Object.assign(PrivacyPolicyPageIndexController, PrivacyPolicyPageIndexController),
}

export default Controllers
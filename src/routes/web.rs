use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{dashboard, users, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/dashboard", dashboard::show);
    route.get("/users", users::show);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}

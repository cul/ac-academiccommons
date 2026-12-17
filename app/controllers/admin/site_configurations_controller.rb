# frozen_string_literal: true

module Admin
  class SiteConfigurationsController < AdminController
    load_and_authorize_resource class: SiteConfiguration

    def update
      if SiteConfiguration.instance.update(site_configuration_params)
        flash[:success] = 'Succesfully updated site option.'
        # https://turbo.hotwired.dev/handbook/drive#redirecting-after-a-form-submission
        redirect_to edit_admin_site_configuration_path status: :see_other
      else
        flash.now[:error] = 'There was an error updating the site option.'
        render :show, status: :unprocessable_entity
      end
    end

    private

    def site_configuration_params
      params.permit(:alert_message, :deposits_enabled, :downloads_enabled, :downloads_message)
    end
  end
end
